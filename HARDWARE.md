# Hardware Configuration

## Summary
- MCU: STM32H723ZGTx
- Source: test/ioc/Downloads.ioc

## Pin Assignments
| Key | Value |
| --- | --- |
| Mcu.Pin0 | PE2 |
| Mcu.Pin1 | PE3 |
| Mcu.Pin10 | PF4 |
| Mcu.Pin11 | PF5 |
| Mcu.Pin12 | PF7 |
| Mcu.Pin13 | PF8 |
| Mcu.Pin14 | PF9 |
| Mcu.Pin15 | PH0-OSC_IN |
| Mcu.Pin16 | PH1-OSC_OUT |
| Mcu.Pin17 | PA0 |
| Mcu.Pin18 | PA1 |
| Mcu.Pin19 | PA2 |
| Mcu.Pin2 | PE5 |
| Mcu.Pin20 | PA3 |
| Mcu.Pin21 | PA4 |
| Mcu.Pin22 | PA5 |
| Mcu.Pin23 | PA6 |
| Mcu.Pin24 | PA7 |
| Mcu.Pin25 | PB0 |
| Mcu.Pin26 | PB1 |
| Mcu.Pin27 | PB2 |
| Mcu.Pin28 | PF14 |
| Mcu.Pin29 | PF15 |
| Mcu.Pin3 | PE6 |
| Mcu.Pin30 | PE7 |
| Mcu.Pin31 | PE8 |
| Mcu.Pin32 | PE9 |
| Mcu.Pin33 | PE11 |
| Mcu.Pin34 | PE12 |
| Mcu.Pin35 | PE13 |
| Mcu.Pin36 | PE14 |
| Mcu.Pin37 | PB10 |
| Mcu.Pin38 | PB11 |
| Mcu.Pin39 | PB12 |
| Mcu.Pin4 | PC13 |
| Mcu.Pin40 | PB13 |
| Mcu.Pin41 | PB14 |
| Mcu.Pin42 | PB15 |
| Mcu.Pin43 | PD8 |
| Mcu.Pin44 | PD9 |
| Mcu.Pin45 | PD10 |
| Mcu.Pin46 | PD11 |
| Mcu.Pin47 | PD12 |
| Mcu.Pin48 | PD14 |
| Mcu.Pin49 | PD15 |
| Mcu.Pin5 | PC14-OSC32_IN |
| Mcu.Pin50 | PG5 |
| Mcu.Pin51 | PG6 |
| Mcu.Pin52 | PC6 |
| Mcu.Pin53 | PC7 |
| Mcu.Pin54 | PA13(JTMS/SWDIO) |
| Mcu.Pin55 | PA14(JTCK/SWCLK) |
| Mcu.Pin56 | PA15(JTDI) |
| Mcu.Pin57 | PC12 |
| Mcu.Pin58 | PD2 |
| Mcu.Pin59 | PD5 |
| Mcu.Pin6 | PC15-OSC32_OUT |
| Mcu.Pin60 | PD6 |
| Mcu.Pin61 | PD7 |
| Mcu.Pin62 | PG9 |
| Mcu.Pin63 | PG11 |
| Mcu.Pin64 | PG13 |
| Mcu.Pin65 | PG14 |
| Mcu.Pin66 | PB3(JTDO/TRACESWO) |
| Mcu.Pin67 | PB6 |
| Mcu.Pin68 | PB7 |
| Mcu.Pin69 | PB8 |
| Mcu.Pin7 | PF1 |
| Mcu.Pin70 | PB9 |
| Mcu.Pin71 | PE0 |
| Mcu.Pin72 | PE1 |
| Mcu.Pin73 | VP_FATFS_VS_Generic |
| Mcu.Pin74 | VP_OCTOSPI1_VS_quad |
| Mcu.Pin75 | VP_RTC_VS_RTC_Activate |
| Mcu.Pin76 | VP_RTC_VS_RTC_Calendar |
| Mcu.Pin77 | VP_SYS_VS_Systick |
| Mcu.Pin78 | VP_TIM1_VS_ClockSourceINT |
| Mcu.Pin79 | VP_TIM2_VS_ClockSourceINT |
| Mcu.Pin8 | PF2 |
| Mcu.Pin80 | VP_TIM3_VS_ClockSourceINT |
| Mcu.Pin81 | VP_TIM5_VS_ClockSourceINT |
| Mcu.Pin82 | VP_TIM23_VS_ClockSourceINT |
| Mcu.Pin83 | VP_TIM24_VS_ClockSourceINT |
| Mcu.Pin9 | PF3 |

## Pin Map
| Pin | Signal |
| --- | --- |
| PA0 | UART4_TX |
| PA1 | UART4_RX |
| PA2 | GPIO_Output |
| PA3 | GPIO_Output |
| PA4 | GPIO_Input |
| PA5 | GPIO_Output |
| PA6 | OCTOSPIM_P1_IO3 |
| PA7 | OCTOSPIM_P1_IO2 |
| PA13(JTMS/SWDIO) | DEBUG_JTMS-SWDIO |
| PA14(JTCK/SWCLK) | DEBUG_JTCK-SWCLK |
| PA15(JTDI) | DEBUG_JTDI |
| PB0 | OCTOSPIM_P1_IO1 |
| PB1 | OCTOSPIM_P1_IO0 |
| PB2 | OCTOSPIM_P1_CLK |
| PB3(JTDO/TRACESWO) | DEBUG_JTDO-SWO |
| PB6 | I2C1_SCL |
| PB7 | I2C1_SDA |
| PB8 | FDCAN1_RX |
| PB9 | FDCAN1_TX |
| PB10 | I2C2_SCL |
| PB11 | I2C2_SDA |
| PB12 | GPIO_Output |
| PB13 | SPI2_SCK |
| PB14 | SPI2_MISO |
| PB15 | SPI2_MOSI |
| PC6 | USART6_TX |
| PC7 | USART6_RX |
| PC12 | UART5_TX |
| PC13 | GPIO_Output |
| PC14-OSC32_IN | RCC_OSC32_IN |
| PC15-OSC32_OUT | RCC_OSC32_OUT |
| PD2 | UART5_RX |
| PD5 | USART2_TX |
| PD6 | USART2_RX |
| PD7 | SPI1_MOSI |
| PD8 | USART3_TX |
| PD9 | USART3_RX |
| PD10 | GPIO_Output |
| PD11 | GPIO_Output |
| PD12 | GPIO_Output |
| PD14 | UART9_RX |
| PD15 | UART9_TX |
| PE0 | GPIO_Output |
| PE1 | GPIO_Output |
| PE2 | USART10_RX |
| PE3 | USART10_TX |
| PE5 | SPI4_MISO |
| PE6 | SPI4_MOSI |
| PE7 | UART7_RX |
| PE8 | UART7_TX |
| PE9 | GPIO_Output |
| PE11 | OCTOSPIM_P1_NCS |
| PE12 | SPI4_SCK |
| PE13 | GPIO_Output |
| PE14 | GPIO_Output |
| PF1 | GPXTI1 |
| PF2 | GPIO_Input |
| PF3 | GPIO_Input |
| PF4 | GPIO_Input |
| PF5 | GPIO_Output |
| PF7 | SPI5_SCK |
| PF8 | SPI5_MISO |
| PF9 | SPI5_MOSI |
| PF14 | I2C4_SCL |
| PF15 | I2C4_SDA |
| PG5 | GPIO_Output |
| PG6 | GPIO_Output |
| PG9 | SPI1_MISO |
| PG11 | SPI1_SCK |
| PG13 | GPIO_Output |
| PG14 | GPIO_Output |
| PH0-OSC_IN | RCC_OSC_IN |
| PH1-OSC_OUT | RCC_OSC_OUT |

## Virtual Pins
| Pin | Signal |
| --- | --- |
| VP_FATFS_VS_Generic | FATFS_VS_Generic |
| VP_OCTOSPI1_VS_quad | OCTOSPI1_VS_quad |
| VP_RTC_VS_RTC_Activate | RTC_VS_RTC_Activate |
| VP_RTC_VS_RTC_Calendar | RTC_VS_RTC_Calendar |
| VP_SYS_VS_Systick | SYS_VS_Systick |
| VP_TIM1_VS_ClockSourceINT | TIM1_VS_ClockSourceINT |
| VP_TIM2_VS_ClockSourceINT | TIM2_VS_ClockSourceINT |
| VP_TIM23_VS_ClockSourceINT | TIM23_VS_ClockSourceINT |
| VP_TIM24_VS_ClockSourceINT | TIM24_VS_ClockSourceINT |
| VP_TIM3_VS_ClockSourceINT | TIM3_VS_ClockSourceINT |
| VP_TIM5_VS_ClockSourceINT | TIM5_VS_ClockSourceINT |

## Peripherals Summary
- FDCAN1: CalculateBaudRateNominal=1200000
- I2C1: Timing=0x60404E72
- I2C2: Timing=0x60404E72
- I2C4: Timing=0x60404E72
- SPI1: BaudRatePrescaler=SPI_BAUDRATEPRESCALER_64; CLKPolarity=SPI_POLARITY_HIGH; CLKPhase=SPI_PHASE_2EDGE; DataSize=SPI_DATASIZE_8BIT; Mode=SPI_MODE_MASTER
- SPI2: BaudRatePrescaler=SPI_BAUDRATEPRESCALER_16; DataSize=SPI_DATASIZE_8BIT; Mode=SPI_MODE_MASTER
- SPI4: BaudRatePrescaler=SPI_BAUDRATEPRESCALER_64; CLKPolarity=SPI_POLARITY_LOW; CLKPhase=SPI_PHASE_1EDGE; DataSize=SPI_DATASIZE_8BIT; Mode=SPI_MODE_MASTER
- SPI5: BaudRatePrescaler=SPI_BAUDRATEPRESCALER_64; CLKPolarity=SPI_POLARITY_HIGH; CLKPhase=SPI_PHASE_2EDGE; DataSize=SPI_DATASIZE_16BIT; Mode=SPI_MODE_MASTER
- UART7: BaudRate=9600
- USART2: VirtualMode-Asynchronous=VM_ASYNC
- USART3: VirtualMode-Asynchronous=VM_ASYNC
- USART6: VirtualMode-Asynchronous=VM_ASYNC
- USART10: BaudRate=9600; VirtualMode-Asynchronous=VM_ASYNC

