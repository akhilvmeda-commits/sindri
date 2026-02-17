# sindri

VS Code extension for parsing STM32CubeMX .ioc files and generating HARDWARE.md documentation.

## Test inputs
`.ioc` samples live in `test/ioc/`.

## Run locally (dev)

1. Open `stm32doc/` in VS Code, the sub folder
2. Run `npm install`
3. Press `F5` (Extension Development Host)
4. In the new window, open the repo folder
5. Run command: `STM32: Generate Hardware Docs`
6. Select an `.ioc` file (examples in `test/ioc/`)
7. Output is written to `HARDWARE.md`
