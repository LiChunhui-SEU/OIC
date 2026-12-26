<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/oic-dark.svg">
    <img src="assets/brand/oic.svg" width="760" alt="OIC · Open Instrument Control">
  </picture>
</h1>

<p align="center">
  <strong>从 SCPI 指令到自主测量</strong><br>
  面向多厂商仪器控制、测量分析与 AI 辅助自动化的开放平台
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="database/README.md">型号索引</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#收录范围">收录范围</a> ·
  <a href="#参与贡献">参与贡献</a>
</p>

## OIC 的三个模块

| 模块 | 核心功能 | 开放状态 |
| --- | --- | --- |
| **[OIC Database](database/README.md)**<br>仪器指令数据库 | 按型号和操作检索 SCPI 指令，离线查阅参数单位、读写属性和手册出处。 | **已公开** |
| **OIC Studio**<br>仪器测控工作台 | 在桌面端连接仪器、配置扫频参数、采集测量数据，对比实时迹线与参考迹线并导出结果。 | 开发中 |
| **OIC Agent**<br>智能测控助手 | 接入自己的大模型 API 或本地模型，用自然语言安排测量任务、分析曲线、自动执行多步测试。写入仪器设置前需用户确认。 | 开发中 |

当前仓库已提供 **OIC Database** 和离线查询工具。Studio 与 Agent 已有本地开发版本，尚未公开发布。

### 一次滤波器测量，三个模块如何配合？

> 先在 1–6 GHz 范围内粗扫，找到通带峰值，再缩小范围精扫，测出 3 dB 带宽。

**Database** 提供当前矢量网络分析仪读取 S21 的指令和迹线定位方法。**Studio** 显示扫频曲线，方便与参考迹线对比。**Agent** 根据粗扫峰值给出精扫范围，经用户确认后调整仪器设置，再根据峰值两侧下降 3 dB 的频点计算带宽。

## 快速开始

**在线查阅** · 打开[型号索引](database/README.md)，按 Ctrl+F 搜索 `N9020A`，点击系列名称。在 JSON 中查找 `rbw`，即可看到分辨率带宽的查询指令、单位和手册页码。

**离线查询** · 在仓库根目录运行以下命令。需要 Node.js 20 或更高版本，无需安装其他依赖或连接仪器。

```sh
node tools/catalog.mjs N9020A rbw
node tools/catalog.mjs ZNB8 response
node tools/catalog.mjs SNA5014A
```

第一条返回频谱分析模式下的分辨率带宽查询指令 `:SENS:BAND:RES?`，单位为 Hz。第二条返回读取复数迹线的指令模板。第三条省略了操作名，会列出该型号的全部操作。

### 同样读取 S21，三款网分如何定位迹线？

三款仪器在指令库里共用操作名 `response`，实际选择测量数据的方式各不相同。

| 型号 | SCPI 指令模板 | 如何选择 S21 |
| --- | --- | --- |
| [Keysight E5071C](database/vendors/keysight/e5071c.json) | `:SENS1:DATA:CORR? {s}` | 确认通道 1 有有效的 S21 数据，再将 `{s}` 替换为 `S21`。 |
| [R&S ZNB8](database/vendors/rohde-schwarz/znb8.json) | `:CALC:DATA:TRAC? '{name}', SDAT` | 查询通道目录，找到 S21 对应的迹线名。若有多条 S21 迹线，需明确选择目标。 |
| [SIGLENT SNA5012A](database/vendors/siglent/sna5012a.json) | `:CALC1:TRAC{trace}:DATA:SDAT?` | 先核对各编号对应的测量参数，再用测量 S21 的迹线编号替换 `{trace}`。 |

这里读取的是已有扫频数据。解码前还需确认迹线与频率轴匹配，并核对传输格式。详见[操作定义](database/operations/vna.sparameter.read_existing.json)。

## 收录范围

**6 家厂商 · 217 个型号 · 6,497 条型号与操作映射 · 324 种 SCPI 指令模板**

| 厂商 | 矢量网络分析仪 | 示波器 | 频谱分析仪 | 信号源 | 合计 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Keysight 是德科技 | 1 | 40 | 21 | 9 | 71 |
| RIGOL 普源精电 | 5 | 17 | 7 | 5 | 34 |
| Rohde & Schwarz 罗德与施瓦茨 | 10 | 7 | 10 | 6 | 33 |
| Ceyear 中电科思仪 | 8 | 5 | 8 | 8 | 29 |
| SIGLENT 鼎阳科技 | 19 | 3 | 2 | 4 | 28 |
| Anritsu 安立 | 9 | 0 | 6 | 7 | 22 |
| **合计** | **52** | **72** | **54** | **39** | **217** |

组合仪器按收录的工作模式计一次。映射数量包含各型号从系列继承的操作，指令模板按 SCPI 原文去重。

> [!IMPORTANT]
> 数据依据手册整理，尚未逐型号真机验证。部分链接指向厂商资料入口。使用前请核对具体型号、固件版本、选件和工作模式。

`r` 表示查询，`w` 表示写入，`rw` 表示读写共用的命令主体。部分查询会取走错误队列中的一条记录，写入操作可能复位仪器或打开射频输出。下发前请替换占位符并逐项核对指令。

## 参与贡献

1. 参考[系列样例](database/series/SSA3000X.json)和[字段定义](database/series.schema.json)，注明适用型号、手册版本、页码或章节、操作名、读写属性与单位。
2. 运行 `node tools/catalog.mjs --check` 检查数据一致性，同步更新[型号索引](database/README.md)和中英文首页的收录统计。
3. 提交示例前请去除设备序列号、网络地址和实验数据。
