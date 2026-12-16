---
title: pH Monitoring
description: Monitor live raw pH streams and inspect historical calibrated pH charts, uncalibrated spans, and data tables.
---

# pH Monitoring

AdvancedProber Platform gives you three ways to watch your pH probes under the **pH** section of the left sidebar:

1. **Realtime** (`#ph-realtime`) — watch live **raw** sensor values (`1–1024`) streaming from your device in real time.
2. **All probes** (`#ph`) — compare historical **calibrated pH** readings across all probes on a shared scale, or inspect them in a combined table.
3. **Per probe** (`#ph-per-probe`) — zoom in on a single probe's historical **calibrated pH** chart and detailed per-reading table (including raw values and calibration IDs).

---

## Live pH (`Realtime`)

Use **pH → Realtime** (`#ph-realtime`) to check that your probes are connected and responding before running an experiment or starting a calibration.

![Live pH realtime stream showing raw probe charts](/media/ph-realtime.png)

### What you see on this screen

- **Status bar**: Shows the MQTT connection state (such as `MQTT connected (<broker>) · 6 probes streaming`) or `Waiting for device response...` while waiting for the first readings. If the stream disconnects or cannot start, the status bar displays the error message.
- **Probe cards**: Each active channel appears as its own card labeled **pH Probe 1 (A1)** through **pH Probe 6 (A6)**.
  - The card header shows the latest (or hovered) reading in **`raw`** units (for example, `512 raw`), its **UTC timestamp**, and the number of points buffered in the current session (for example, `1,240 points`).
  - The Y-axis is labeled **`Raw pH (1–1024)`**.
- **Synchronized crosshair**: Move your pointer over any probe chart to align a vertical crosshair across **all** probe cards at the same time. Every card header updates to show the reading at that timestamp.
- **Refresh button**: Click **Refresh** in the top-right toolbar to clear the in-memory chart buffer and restart the live stream.

::: info Why does Realtime show "raw" values instead of pH?
The **Realtime** view streams raw ADC counts (`1–1024`) directly from the hardware so you can verify sensor response immediately—even before a probe is calibrated. To view converted **pH** values (like `pH 7.00`), use **All probes** or **Per probe**.
:::

::: tip Memory buffer limit
Each probe chart keeps up to **50,000** live points in memory during a session. If you leave **Realtime** open for a long time, older points are automatically trimmed as new ones arrive.
:::

---

## Historical pH (`All probes` & `Per probe`)

Once readings are saved, switch to **pH → All probes** (`#ph`) or **pH → Per probe** (`#ph-per-probe`) to inspect calibrated pH trends over time.

![Historical pH monitoring view with All probes charts](/media/ph-historical.png)

### Step 1: Choose your view

- **All probes (`#ph`)**: Shows a multi-chart grid with one card for every probe that recorded data in the selected time range. Each card header displays the latest/hovered pH value (e.g., `pH 7.00`), its UTC timestamp, and how many points were calibrated (for example, `1,440 points · 1,440/1,440 calibrated`).
- **Per probe (`#ph-per-probe`)**: Shows a single full-width chart for one probe at a time. Click the probe selector button in the top toolbar (labeled **Choose a probe** or the current probe, such as **Probe 1**) to switch between probes.

### Step 2: Select a time range

Click the time range button in the top toolbar (defaults to **Last 24 hours**) to open the range menu:

- **Quick ranges**: Pick **Last 5 minutes**, **Last 6 hours**, **Last 12 hours**, **Last 24 hours**, or **Last 48 hours**.
- **Custom range**:
  1. Enter **From date** and **To date** in `YYYY-MM-DD` format.
  2. Enter **From time** and **To time** (`1:00` to `12:59`) and choose **AM** or **PM**.
  3. Choose the time zone for your input: **UTC (UTC+0)**, **WIB (UTC+7)**, **WITA (UTC+8)**, or **WIT (UTC+9)**.
  4. Click **Apply custom range**.

::: info Time zone conversion
Custom range inputs are automatically converted to **UTC** before loading data from the server. If a selected range contains too many readings, the platform asks you to choose a narrower range and try again.
:::

### Step 3: Zoom and inspect charts

1. Click **Zoom** in the top toolbar to turn on drag-to-zoom mode.
2. Click and drag horizontally across any chart to highlight a time window. In **All probes** mode, the selection highlights across all probe charts simultaneously.
3. Release the mouse button to reload that exact window (rounded to whole minutes) as a **Custom** range. **Zoom** mode turns off automatically afterward.
4. Click **Refresh** anytime to reload data for the current range.

---

## Understanding Chart Features

### Shared Y-axis range (multi-chart views)

In multi-chart views (**Realtime** `#ph-realtime` and **All probes** `#ph`), every probe chart uses a **shared Y-axis range** calculated across all visible probes.

- **Why it helps**: If Probe A1 is at `pH 7.00` and Probe A2 drifts to `pH 4.20`, both charts share the exact same vertical scale so you can compare probes at a glance without being misled by auto-scaled axes.
- **Per probe exception**: In **Per probe** (`#ph-per-probe`), only one chart is displayed, so the Y-axis automatically scales to fit that single probe's readings.

### Uncalibrated hatched spans

In historical **Charts**, you may see **diagonal red-striped bands** behind parts of a curve.

- **What they mean**: Readings recorded during those time intervals were stored **without** an active calibration (`Calibrated: No`). The card header also shows this in its calibrated count (for example, `600/1,200 calibrated`).
- **How they look**: Consecutive uncalibrated samples are grouped into continuous bands shaded with a light red tint and **45-degree diagonal red stripes**.
- **What to do**: Treat pH values inside a hatched span as uncalibrated estimates. To record calibrated readings going forward, run [pH Calibration](./ph-calibration.md) for the affected probe(s).

::: warning Watch for hatched spans
If a probe shows red diagonal hatching for recent data, no calibration record was active when those samples were recorded. Calibrate the probe before relying on those readings for analysis.
:::

---

## Using the `Charts` and `Tables` Tabs

Both **All probes** (`#ph`) and **Per probe** (`#ph-per-probe`) provide **Charts** and **Tables** tabs directly below the top status tile.

### `Charts` tab

Displays the interactive Dygraph charts with synchronized crosshairs, drag-to-zoom, shared Y-axis scaling (in multi-chart views), and uncalibrated hatched spans.

### `Tables` tab

Switch to **Tables** to inspect exact numeric values row by row:

| View | Columns shown |
| :--- | :--- |
| **All probes** (`#ph`) | **Timestamp (UTC)**, plus one column per probe (such as **pH Probe 1 (A1)**). Missing timestamps show `—`. |
| **Per probe** (`#ph-per-probe`) | **Acquired at (UTC)**, **pH**, **Raw value**, **Calibrated** (`Yes` / `No`), and **Calibration ID**. |

#### Table controls & exports

- **Hide heat map / Show heat map** (in the top toolbar): Toggles color shading on pH cells from low to high values so outliers stand out immediately. Your preference is saved automatically.
- **Export CSV**: Downloads the current table as a `.csv` file with machine-friendly column headers (such as `timestamp_utc` or `acquired_at`).
- **Export Excel**: Downloads the current table as an `.xlsx` spreadsheet with human-readable headers.

::: tip Exporting a single probe's full history
If you need raw ADC counts alongside calibrated pH and calibration IDs, switch to **Per probe** (`#ph-per-probe`), open the **Tables** tab, and click **Export CSV** or **Export Excel**.
:::
