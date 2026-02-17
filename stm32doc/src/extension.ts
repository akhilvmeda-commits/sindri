import * as vscode from "vscode";
import { Buffer } from "buffer";


export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    "stm32doc.generateHardwareDocs",
    async () => {
      // 1) Make sure we have a folder open
      const folders = vscode.workspace.workspaceFolders;
      if (!folders || folders.length === 0) {
        vscode.window.showErrorMessage("Open a folder in VS Code first.");
        return;
      }
      const rootUri = folders[0].uri;

      // 2) Find .ioc files
      const iocFiles = await vscode.workspace.findFiles("**/*.ioc", "**/node_modules/**", 50);

      if (iocFiles.length === 0) {
        vscode.window.showErrorMessage("No .ioc file found in this folder.");
        return;
      }

      // 3) If multiple, let user pick
      let picked = iocFiles[0];
      if (iocFiles.length > 1) {
        const items = iocFiles.map((u) => ({
          label: vscode.workspace.asRelativePath(u),
          uri: u,
        }));
        const choice = await vscode.window.showQuickPick(items, {
          title: "Select a .ioc file",
        });
        if (!choice) {
          return;
        }
        picked = choice.uri;
      }

      // 4) Read the .ioc text
      const iocBytes = await vscode.workspace.fs.readFile(picked);
      const iocText = Buffer.from(iocBytes).toString("utf8");

      // 5) Parse .ioc key/value lines and extract pin assignments
      const entries: Array<{ key: string; value: string }> = [];
      for (const rawLine of iocText.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line) {
          continue;
        }
        const eqIndex = line.indexOf("=");
        if (eqIndex === -1) {
          continue;
        }
        const key = line.slice(0, eqIndex).trim();
        const value = line.slice(eqIndex + 1).trim();
        if (!key) {
          continue;
        }
        entries.push({ key, value });
      }

      const mcuEntry = entries.find((entry) => entry.key === "Mcu.Name");
      const mcuName = mcuEntry?.value || "Unknown MCU";

      const comparePins = (left: string, right: string): number => {
        const pinPattern = /^P([A-Z]+)(\d+)(.*)$/;
        const leftMatch = left.match(pinPattern);
        const rightMatch = right.match(pinPattern);

        if (leftMatch && rightMatch) {
          const portCompare = leftMatch[1].localeCompare(rightMatch[1]);
          if (portCompare !== 0) {
            return portCompare;
          }
          const leftNum = Number.parseInt(leftMatch[2], 10);
          const rightNum = Number.parseInt(rightMatch[2], 10);
          if (leftNum !== rightNum) {
            return leftNum - rightNum;
          }
          return leftMatch[3].localeCompare(rightMatch[3]);
        }

        if (leftMatch) {
          return -1;
        }
        if (rightMatch) {
          return 1;
        }
        return left.localeCompare(right);
      };

      const escapeMd = (text: string): string => text.replace(/\|/g, "\\|");

      const pinKeyPattern = /^Mcu\.Pin\d+$/;
      const pinEntries = entries
        .filter((entry) => pinKeyPattern.test(entry.key))
        .sort((a, b) => {
          const byKey = a.key.localeCompare(b.key);
          if (byKey !== 0) {
            return byKey;
          }
          return a.value.localeCompare(b.value);
        });

      const assignedPins = pinEntries
        .map((entry) => entry.value.trim())
        .filter((pin) => pin.length > 0);

      const signalPattern = /^(.+)\.Signal$/;
      const allSignalEntries = entries
        .map((entry) => {
          const match = entry.key.match(signalPattern);
          if (!match) {
            return null;
          }
          const pin = match[1].trim();
          if (!pin) {
            return null;
          }
          return { pin, signal: entry.value };
        })
        .filter(
          (entry: { pin: string; signal: string } | null): entry is { pin: string; signal: string } =>
            entry !== null
        );

      const physicalSignalEntries = allSignalEntries
        .filter((entry) => !entry.pin.startsWith("VP_"))
        .sort((a, b) => {
          const byPin = comparePins(a.pin, b.pin);
          if (byPin !== 0) {
            return byPin;
          }
          return a.signal.localeCompare(b.signal);
        });

      const virtualSignalEntries = allSignalEntries
        .filter((entry) => entry.pin.startsWith("VP_"))
        .sort((a, b) => {
          const byPin = a.pin.localeCompare(b.pin);
          if (byPin !== 0) {
            return byPin;
          }
          return a.signal.localeCompare(b.signal);
        });

      const peripheralPattern = /^(UART|USART|I2C|SPI|FDCAN)(\d+)\.(.+)$/;
      type PeripheralInfo = { type: string; num: number; settings: Array<{ key: string; value: string }> };
      const peripherals = new Map<string, PeripheralInfo>();

      const isRelevantSetting = (type: string, settingKey: string): boolean => {
        if (type === "UART" || type === "USART") {
          return settingKey === "BaudRate" || settingKey.startsWith("VirtualMode");
        }
        if (type === "I2C") {
          return settingKey === "Timing";
        }
        if (type === "SPI") {
          return (
            settingKey === "BaudRatePrescaler" ||
            settingKey === "CLKPolarity" ||
            settingKey === "CLKPhase" ||
            settingKey === "DataSize" ||
            settingKey === "Mode"
          );
        }
        if (type === "FDCAN") {
          return settingKey === "CalculateBaudRateNominal";
        }
        return false;
      };

      for (const entry of entries) {
        const match = entry.key.match(peripheralPattern);
        if (!match) {
          continue;
        }
        const [, type, numStr, settingKey] = match;
        if (!isRelevantSetting(type, settingKey)) {
          continue;
        }
        const key = `${type}${numStr}`;
        if (!peripherals.has(key)) {
          peripherals.set(key, { type, num: Number.parseInt(numStr, 10), settings: [] });
        }
        peripherals.get(key)!.settings.push({ key: settingKey, value: entry.value });
      }

      const peripheralOrder = (a: PeripheralInfo, b: PeripheralInfo): number => {
        const typeCompare = a.type.localeCompare(b.type);
        if (typeCompare !== 0) {
          return typeCompare;
        }
        return a.num - b.num;
      };

      const orderSettings = (type: string, settings: Array<{ key: string; value: string }>): Array<{ key: string; value: string }> => {
        if (type === "UART" || type === "USART") {
          return settings.sort((a, b) => {
            const weight = (k: string) => (k === "BaudRate" ? 0 : k.startsWith("VirtualMode") ? 1 : 2);
            const wa = weight(a.key);
            const wb = weight(b.key);
            if (wa !== wb) {
              return wa - wb;
            }
            return a.key.localeCompare(b.key);
          });
        }
        if (type === "SPI") {
          const order = new Map([
            ["BaudRatePrescaler", 0],
            ["CLKPolarity", 1],
            ["CLKPhase", 2],
            ["DataSize", 3],
            ["Mode", 4],
          ]);
          return settings.sort((a, b) => {
            const wa = order.has(a.key) ? order.get(a.key)! : 99;
            const wb = order.has(b.key) ? order.get(b.key)! : 99;
            if (wa !== wb) {
              return wa - wb;
            }
            return a.key.localeCompare(b.key);
          });
        }
        return settings.sort((a, b) => a.key.localeCompare(b.key));
      };

      const peripheralLines = Array.from(peripherals.values())
        .filter((p) => p.settings.length > 0)
        .sort(peripheralOrder)
        .map((p) => {
          const settings = orderSettings(p.type, p.settings).map((s) => `${escapeMd(s.key)}=${escapeMd(s.value)}`);
          return `- ${p.type}${p.num}: ${settings.join("; ")}`;
        });

      const assignmentCounts = new Map<string, number>();
      for (const entry of pinEntries) {
        const pin = entry.value.trim();
        if (!pin) {
          continue;
        }
        assignmentCounts.set(pin, (assignmentCounts.get(pin) || 0) + 1);
      }

      const signalCounts = new Map<string, number>();
      for (const entry of physicalSignalEntries) {
        signalCounts.set(entry.pin, (signalCounts.get(entry.pin) || 0) + 1);
      }

      const signalByPin = new Map<string, string>();
      for (const entry of physicalSignalEntries) {
        if (!signalByPin.has(entry.pin)) {
          signalByPin.set(entry.pin, entry.signal);
        }
      }

      const missingSignalPins = Array.from(
        new Set(
          assignedPins.filter(
            (pin) => pin.length > 0 && !pin.startsWith("VP_") && !signalByPin.has(pin)
          )
        )
      ).sort(comparePins);

      const duplicatePins = Array.from(
        new Set(
          [
            ...Array.from(assignmentCounts.entries())
              .filter(([, count]) => count > 1)
              .map(([pin]) => pin),
            ...Array.from(signalCounts.entries())
              .filter(([, count]) => count > 1)
              .map(([pin]) => pin),
          ]
        )
      )
        .sort(comparePins);

      const warnings: string[] = [];
      for (const pin of duplicatePins) {
        warnings.push(`Pin \`${escapeMd(pin)}\` appears multiple times.`);
      }
      for (const pin of missingSignalPins) {
        warnings.push(`Pin \`${escapeMd(pin)}\` has no Signal mapping.`);
      }

      // 6) Build HARDWARE.md
      const md =
`# Hardware Configuration

## Summary
- MCU: ${mcuName}
- Source: ${vscode.workspace.asRelativePath(picked)}

## Pin Assignments
${pinEntries.length
  ? `| Key | Value |
| --- | --- |
${pinEntries.map((entry) => `| ${escapeMd(entry.key)} | ${escapeMd(entry.value)} |`).join("\n")}`
  : "_No pin assignments found._"}

## Pin Map
${physicalSignalEntries.length
  ? `| Pin | Signal |
| --- | --- |
${physicalSignalEntries.map((entry) => `| ${escapeMd(entry.pin)} | ${escapeMd(entry.signal)} |`).join("\n")}`
  : "_No pin signal mappings found._"}
${virtualSignalEntries.length
  ? `
## Virtual Pins
| Pin | Signal |
| --- | --- |
${virtualSignalEntries.map((entry) => `| ${escapeMd(entry.pin)} | ${escapeMd(entry.signal)} |`).join("\n")}`
  : ""}
${peripheralLines.length
  ? `
## Peripherals Summary
${peripheralLines.join("\n")}`
  : ""}
${warnings.length ? `

## Warnings
${warnings.map((warning) => `- ${warning}`).join("\n")}` : ""}
`;

      // 7) Write the doc
      const outUri = vscode.Uri.joinPath(rootUri, "HARDWARE.md");
      await vscode.workspace.fs.writeFile(outUri, Buffer.from(md, "utf8"));

      // 8) Open it in editor + notify
      const doc = await vscode.workspace.openTextDocument(outUri);
      await vscode.window.showTextDocument(doc);
      vscode.window.showInformationMessage("Generated HARDWARE.md");
    }
  );

  context.subscriptions.push(disposable);
}

export function deactivate() {}
