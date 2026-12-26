# SCPI model index · 型号索引

[OIC](../README.md) · [中文指南](../README_CN.md) · [Schema](series.schema.json)

Search for a model with Ctrl+F. Follow the series link to inspect its JSON. For models marked †, commands come from [VNA profiles](vna.json). The three original profiles also have separate [query examples](vendors/).

按 Ctrl+F 查找型号，点击系列名称可查看数据。标记 † 的型号使用 [VNA 操作表](vna.json)中的指令。含 `inherits` 的系列沿用对应基础型号的操作，使用前请核对具体型号的手册和选件。

The final column counts operations **per model**. Model coverage reflects manual records only.

## Vector network analyzers · 矢量网络分析仪 (52)

| Vendor | Series | Models | Ops/model |
| --- | --- | --- | ---: |
| Anritsu | [ShockLine / VectorStar](series/ANRITSU_SHOCKLINE.json) | MS46121B, MS46122B, MS46131A, MS46322B, MS46522B, MS46524B, MS4642B, MS4644B, MS4647B | 31 |
| Ceyear | [3672 / 3656 / 3674](series/CEYEAR_3672.json) | 3672A, 3672B, 3672C, 3672D, 3672E, 3656B, 3656D, 3674L | 33 |
| Keysight | [ENA](vendors/keysight/e5071c.json) † | E5071C | 29 |
| R&S | [ZNB](vendors/rohde-schwarz/znb8.json) † | ZNB8 | 30 |
| R&S | [ZNB / ZNLE / ZNA](series/RS_ZNB_ZNLE.json) | ZNB4, ZNB20, ZNB40, ZNLE3, ZNLE6, ZNLE14, ZNLE18, ZNA26, ZNA43 | 34 |
| RIGOL | [RSA3000N / RSA5000N (VNA)](series/RIGOL_RSA_VNA.json) | RSA3015N, RSA3030N, RSA3045N, RSA5032N, RSA5065N | 26 |
| SIGLENT | [SNA5000A](vendors/siglent/sna5012a.json) † | SNA5012A | 30 |
| SIGLENT | [SNA5000A / 6000A / 5000X-E / SHN900A](series/SIGLENT_VNA_EN05A.json) † | SNA5002A, SNA5004A, SNA5014A, SNA5022A, SNA6022A, SNA6122A, SNA6024A, SNA6124A, SNA5032A, SNA6032A, SNA6132A, SNA6034A, SNA6134A, SHN914A, SHN920N, SHN926A, SNA5003X-E, SNA5006X-E | 30 |

## Oscilloscopes · 示波器 (72)

| Vendor | Series | Models | Ops/model |
| --- | --- | --- | ---: |
| Ceyear | [4456 系列](series/CEYEAR_4456.json) | 4456, 4456A, 4456B, 4456C, 4456D | 27 |
| Keysight | [InfiniiVision 1000 X](series/KS1000.json) | EDUX1002A, EDUX1002G, DSOX1102A, DSOX1102G | 33 |
| Keysight | [InfiniiVision 3000T X](series/KS3000T.json) | DSOX3012T, MSOX3012T, DSOX3014T, MSOX3014T, DSOX3022T, MSOX3022T, DSOX3024T, MSOX3024T, DSOX3032T, MSOX3032T, DSOX3034T, MSOX3034T, DSOX3052T, MSOX3052T, DSOX3054T, MSOX3054T, DSOX3102T, MSOX3102T, DSOX3104T, MSOX3104T | 33 |
| Keysight | [InfiniiVision 4000 X](series/KS4000.json) | DSOX4022A, MSOX4022A, DSOX4024A, MSOX4024A, DSOX4032A, MSOX4032A, DSOX4034A, MSOX4034A, DSOX4052A, MSOX4052A, DSOX4054A, MSOX4054A, DSOX4104A, MSOX4104A, DSOX4154A, MSOX4154A | 33 |
| R&S | [RTB2000 / RTM3000 / MXO 4](series/RS_RTB_MXO.json) | RTB2002, RTB2004, RTM3002, RTM3004, RTA4004, MXO44, MXO54 | 28 |
| RIGOL | [DS1000Z](series/RG.json) | DS1054Z, DS1074Z Plus, DS1104Z Plus, DS1074Z-S Plus, DS1104Z-S Plus | 29 |
| RIGOL | [MSO5000 / DHO800 / DHO1000 / DHO4000](series/RIGOL_MSO_DHO.json) | MSO5074, MSO5104, MSO5204, MSO5354, DHO804, DHO814, DHO914, DHO924S, DHO1074, DHO1204, DHO4204, DHO4404 | 30 |
| SIGLENT | [SDS1000X-E](series/SDS1000.json) | SDS1104X-E, SDS1204X-E, SDS1202X-E | 27 |

## Spectrum analyzers · 频谱分析仪 (54)

| Vendor | Series | Models | Ops/model |
| --- | --- | --- | ---: |
| Anritsu | [Field Master Pro / MS2830A](series/ANRITSU_MS_SA.json) | MS2090A, MS2830A, MS2840A, MS2850A, MS2720T, MS2760A | 29 |
| Ceyear | [4051 / 4052 / 4024](series/CEYEAR_4051.json) | 4051A, 4051B, 4051C, 4051D, 4051E, 4051G, 4052E, 4024D | 30 |
| Keysight | [FieldFox A](series/FF.json) | N9935A, N9936A, N9937A, N9938A, N9960A, N9961A, N9962A, N9913A, N9914A, N9915A, N9916A, N9917A, N9918A, N9950A, N9951A, N9952A | 29 |
| Keysight | [X-Series SA](series/KA.json) | N9000A, N9010A, N9020A, N9030A, N9038A | 31 |
| R&S | [FSW / FSVA3000 / FPL1000](series/RS_FSW_FSV.json) | FSW8, FSW26, FSW43, FSVA3004, FSVA3013, FSVA3030, FSVA3044, FPL1003, FPL1007, FPL1026 | 34 |
| RIGOL | [DSA800 / RSA3000 / RSA5000](series/RIGOL_DSA_RSA.json) | DSA815, DSA832E, DSA875, RSA3030, RSA3045, RSA5032, RSA5065 | 29 |
| SIGLENT | [SSA3000X](series/SSA3000X.json) | SSA3021X, SSA3032X | 29 |

## Signal generators · 信号源 (39)

| Vendor | Series | Models | Ops/model |
| --- | --- | --- | ---: |
| Anritsu | [MG3690C / MG3710E / Rubidium](series/ANRITSU_MG_SG.json) | MG3692C, MG3694C, MG3697C, MG3710E, MG3740A, MG36221A, MG36241A | 26 |
| Ceyear | [1465 / 1435 / 1466](series/CEYEAR_1465.json) | 1465A, 1465B, 1465D, 1465F, 1465H, 1435A, 1435D, 1466F | 25 |
| Keysight | [EXG / MXG](series/KSGref.json) | N5171B, N5172B, N5173B, N5181B, N5182B, N5183B | 27 |
| Keysight | [PSG](series/PSG.json) | E8257D, E8267D, E8663D | 27 |
| R&S | [SMB100A / SMB100B / SMW200A](series/RS_SMB_SMW.json) | SMB100A, SMB100B, SMBV100B, SMW200A, SMC100A, SGS100A | 28 |
| RIGOL | [DSG800 / DSG3000B](series/RIGOL_DSG.json) | DSG815, DSG821, DSG836, DSG3065B, DSG3136B | 25 |
| SIGLENT | [SSG3000X](series/SSG3.json) | SSG3021X, SSG3032X, SSG3021X-IQ, SSG3032X-IQ | 25 |
