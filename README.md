<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/oic-dark.svg">
    <img src="assets/brand/oic.svg" width="760" alt="OIC · Open Instrument Control">
  </picture>
</h1>

<p align="center">
  <strong>From SCPI Commands to Autonomous Measurements</strong><br>
  A platform for multi-vendor instrument control, measurement and AI-assisted automation.
</p>

<p align="center">
  <a href="README_CN.md">简体中文</a> ·
  <a href="database/README.md">Browse models</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#coverage">Coverage</a> ·
  <a href="#contribute">Contribute</a>
</p>

## The OIC platform

| Module | What it does | Availability |
| --- | --- | --- |
| **[OIC Database](database/README.md)** | Look up SCPI commands by model and operation. Check units, access modes and source references offline. | **Public** |
| **OIC Studio** | Connect instruments, configure sweeps, compare live and reference traces, and export measurements from a desktop workbench. | In development |
| **OIC Agent** | Connect your own model API or a local model. Describe a measurement in natural language, analyze traces and automate multi-step tests with approval for writes. | In development |

This repository currently ships **OIC Database** and its offline lookup tool. The Studio and Agent prototypes run locally and have not been released.

### One measurement across three modules

> Find the passband peak between 1 and 6 GHz, then zoom in and measure the 3 dB bandwidth.

For this filter measurement, **Database** identifies how the selected vector network analyzer (VNA) addresses the S21 trace. **Studio** displays the sweep and lets you inspect the trace against a reference. **Agent** uses the coarse sweep to propose a finer span around the peak and asks for approval before changing settings. It then calculates the bandwidth from the two 3 dB crossings.

## Quick start

**On GitHub** · Open the [model index](database/README.md), search for a model such as `N9020A` and follow its series link. In the JSON record, find `rbw` to see the resolution bandwidth query, unit and manual page.

**Offline** · Run these commands from the repository root with Node.js 20 or later. No additional packages or instrument connection are required.

```sh
node tools/catalog.mjs N9020A rbw
node tools/catalog.mjs ZNB8 response
node tools/catalog.mjs SNA5014A
```

The first lookup returns `:SENS:BAND:RES?` in Hz for spectrum analyzer mode. The second returns a complex trace query. Omit the operation ID, as in the third example, to list all operations for a model.

### Reading S21 on three different VNAs

The operation ID is `response` in all three cases. What changes is how the instrument selects the measurement.

| Model | SCPI template | How to select S21 |
| --- | --- | --- |
| [Keysight E5071C](database/vendors/keysight/e5071c.json) | `:SENS1:DATA:CORR? {s}` | Confirm channel 1 has valid S21 data, then set `{s}` to `S21`. |
| [R&S ZNB8](database/vendors/rohde-schwarz/znb8.json) | `:CALC:DATA:TRAC? '{name}', SDAT` | Resolve the trace name from the channel catalog. If several traces measure S21, choose the intended one. |
| [SIGLENT SNA5012A](database/vendors/siglent/sna5012a.json) | `:CALC1:TRAC{trace}:DATA:SDAT?` | Check which numbered trace measures S21 before replacing `{trace}`. |

The [operation definition](database/operations/vna.sparameter.read_existing.json) describes reading an existing sweep. Check that the trace and frequency axis match and confirm the transfer format before decoding the data.

## Coverage

**6 vendors · 217 models · 6,497 model–operation pairs · 324 distinct SCPI templates**

| Vendor | VNAs | Oscilloscopes | Spectrum analyzers | Signal generators | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Keysight | 1 | 40 | 21 | 9 | 71 |
| RIGOL | 5 | 17 | 7 | 5 | 34 |
| Rohde & Schwarz | 10 | 7 | 10 | 6 | 33 |
| Ceyear | 8 | 5 | 8 | 8 | 29 |
| SIGLENT | 19 | 3 | 2 | 4 | 28 |
| Anritsu | 9 | 0 | 6 | 7 | 22 |
| **Total** | **52** | **72** | **54** | **39** | **217** |

Each model counts once under the mode cataloged here. The pair count includes operations inherited from a series. Identical SCPI strings count as one template.

> [!IMPORTANT]
> Coverage is based on manuals. Hardware compatibility remains unverified. Some links lead to vendor portals. Check the model, firmware, options and measurement mode before using a command.

Access flags distinguish queries (`r`), writes (`w`) and read/write command stems (`rw`). A query can consume an error queue entry. Writes can reset the instrument or enable RF output. Replace placeholders and review every command before sending it.

## Contribute

1. Use the [SSA3000X record](database/series/SSA3000X.json) and [series schema](database/series.schema.json) to document exact models, manual edition, page or section, operation ID, access and unit.
2. Run `node tools/catalog.mjs --check` and update the [model index](database/README.md) and coverage counts in both languages.
3. Remove serial numbers, network addresses and private measurements before submitting examples.
