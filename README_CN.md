# OIC · 开放仪器控制

[English](README.md) · [按型号查指令](database/README.md) · [系列数据格式](database/series.schema.json)

OIC（Open Instrument Control）的首个公开模块是多厂商 SCPI 指令库。输入仪器型号和操作名，即可查到指令模板、单位和资料出处。查询工具在本地运行，不连接仪器，也不下发指令。

## 查一条指令

在[型号索引](database/README.md)中按 Ctrl+F 搜索仪器型号，点击系列名称即可查看 JSON。也可以在仓库根目录运行以下命令，需要 Node.js 20 或更高版本，无需安装其他依赖。

```sh
node tools/catalog.mjs N9020A rbw
node tools/catalog.mjs ZNB8 response
node tools/catalog.mjs SNA5014A
```

第一条查询 N9020A 在频谱分析模式下的分辨率带宽，返回 `:SENS:BAND:RES?`，单位为 Hz。第二条查询 ZNB8 的复数迹线读取模板。省略操作名时，工具列出该型号的全部操作。

### 同样读取 S21，三台网分如何定位迹线？

| 型号 | 指令模板 | 使用前需要确认 |
| --- | --- | --- |
| Keysight E5071C | `:SENS1:DATA:CORR? {s}` | 通道 1 中有有效的 S21 数据，将 `{s}` 替换为 `S21` |
| R&S ZNB8 | `:CALC:DATA:TRAC? '{name}', SDAT` | 查迹线目录，确认与 S21 对应的迹线名称 |
| SIGLENT SNA5012A | `:CALC1:TRAC{trace}:DATA:SDAT?` | 核对迹线编号对应的测量参数，再替换 `{trace}` |

读取已有数据时，还要核对扫频状态、频率轴和传输格式。详见[操作定义](database/operations/vna.sparameter.read_existing.json)和[三款仪器的示例](database/vendors/)。

## 收录范围

[厂商统计](README.md#coverage)共 6 家、217 个型号，其中矢量网络分析仪 52 款、示波器 72 款、频谱分析仪 54 款、信号源 39 款。组合仪器按收录模式计一次。将每个型号对应的操作展开后共有 6,497 条映射，按指令模板原文去重后为 324 种。

数据依据手册整理，尚未逐型号真机验证。部分资料链接指向厂商入口。使用前请核对具体型号、固件、选件与工作模式。标记 `r` 表示查询，`w` 表示写入，`rw` 表示读写共用的命令主体。部分查询会取走错误队列中的一条记录，写入操作可能复位设备或打开射频输出。请逐项核对后再操作。

## 补充型号

参考[系列样例](database/series/SSA3000X.json)和[字段定义](database/series.schema.json)，注明适用型号、手册版本、页码或章节、操作名、读写属性与单位。运行 `node tools/catalog.mjs --check` 检查数据一致性，同步更新索引和统计。示例中请去除设备序列号、网络地址与实验数据。

仪器驱动、自动化测试和 AI 辅助控制计划分阶段公开。
