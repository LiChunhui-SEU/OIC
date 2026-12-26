# OIC · Open Instrument Control

[中文说明](README_CN.md) · [Model index](database/README.md) · [Series schema](database/series.schema.json)

Look up an instrument by model and operation, then inspect the SCPI template, unit and manual reference. This first public module is an **offline command catalog**. It does not open a connection or send commands to a device.

**6 vendors · 217 models · 6,497 model–operation pairs · 324 distinct SCPI templates**

## Try a lookup

Browse the [model index](database/README.md) directly on GitHub, or run the following from the repository root with Node.js 20 or newer. There are no dependencies to install.

```sh
node tools/catalog.mjs N9020A rbw
node tools/catalog.mjs ZNB8 response
node tools/catalog.mjs SNA5014A
```

| Model | Operation | Template | Interpretation |
| --- | --- | --- | --- |
| Keysight N9020A | `rbw` | `:SENS:BAND:RES?` | Resolution bandwidth in Hz in spectrum analyzer mode |
| Keysight E5071C | `response` | `:SENS1:DATA:CORR? {s}` | Select the S-parameter, e.g. S21 |
| R&S ZNB8 | `response` | `:CALC:DATA:TRAC? '{name}', SDAT` | Resolve the target trace name first |
| SIGLENT SNA5012A | `response` | `:CALC1:TRAC{trace}:DATA:SDAT?` | Verify the numbered trace measures the intended parameter |

Omit the operation ID to list all operations for a model. Brace-delimited placeholders require context. Do not send them verbatim.

## Coverage

| Vendor | VNAs | Oscilloscopes | Spectrum analyzers | Signal generators | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Keysight | 1 | 40 | 21 | 9 | 71 |
| RIGOL | 5 | 17 | 7 | 5 | 34 |
| Rohde & Schwarz | 10 | 7 | 10 | 6 | 33 |
| Ceyear | 8 | 5 | 8 | 8 | 29 |
| SIGLENT | 19 | 3 | 2 | 4 | 28 |
| Anritsu | 9 | 0 | 6 | 7 | 22 |
| **Total** | **52** | **72** | **54** | **39** | **217** |

Each model counts once under the mode cataloged here. Models in one series may share templates. The pair count includes inherited operations. Distinct templates are counted by exact SCPI string.

## Evidence and limitations

These records are based on documentation. Hardware compatibility remains unverified. Some source links lead to a vendor portal. Check the exact model, firmware, installed options and measurement mode against the relevant manual before use.

`r` denotes a query, `w` a write and `rw` a read/write command stem. Queries can have side effects, such as consuming an error queue entry. Writes may reset an instrument or enable RF output. Review each command before use.

## Contribute

Start with a [series record](database/series/SSA3000X.json). Include exact models, manual edition, page or section, operation ID, access and unit. Check the [schema](database/series.schema.json), run `node tools/catalog.mjs --check` for consistency checks, and update the model index and counts. Remove serial numbers, network addresses and private measurements from examples.

Future work includes drivers, automated measurements and AI-assisted control. The current release is limited to the catalog and lookup tools.
