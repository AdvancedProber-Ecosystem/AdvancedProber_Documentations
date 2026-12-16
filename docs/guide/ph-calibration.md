---
title: pH Calibration
description: Step-by-step guide to calibrating pH probes with a temperature reference and buffer solutions in AdvancedProber Platform.
---

# pH Calibration

Calibrating your pH probes ensures that raw sensor readings (`1–1024`) are accurately converted into **pH** values (`0–14`) and removes the red uncalibrated hatched spans from your historical charts.

Open the calibration wizard from the left sidebar: **pH → Calibrate probes** (`#ph-calibrate`).

![pH Calibration wizard overview](/media/ph-calibrate.png)

---

## Before You Begin

Gather these items before starting Step 1:

- **Fresh pH buffer solutions** matching the reference points you plan to use (the defaults are **pH 4.00**, **pH 7.00**, and **pH 10.00**).
- **Clean containers** for each buffer solution.
- **Distilled water** and clean lint-free wipes or tissue for rinsing and gently blotting probes dry between buffers.

::: tip Guided 4-step progress bar
The progress bar at the top tracks your place through **Select pH probe** → **Temperature reference** → **Calibrate** → **Calibration**. You can click any completed step in the progress bar to jump back and change settings (jumping back from Step 4 stops any active calibration stream).
:::

---

## Step-by-Step Walkthrough

![pH Calibration step-by-step walkthrough](/media/ph-calibration-walkthrough.gif)

### Step 1: Choose pH probe scope

1. Choose which probes to calibrate:
   - **All probes** (`A1–A6`): Calibrates all six pH probe channels one after another (selected by default).
   - **Specific probe** (`Custom`): Opens the **Select pH probes** grid (`pH Probe 1` through `pH Probe 6`, channels `A1–A6`) so you can toggle one or more specific channels.
2. Check for existing calibration badges: Probes that already have a saved calibration display a **`Calibrated`** badge (with the UTC timestamp of the last update, such as `Calibrated · <timestamp>`) on their card.
3. Click **Next** to continue, or **Cancel** to reset all wizard selections back to their defaults.

::: info
If you choose **Specific probe**, at least one probe must be selected before **Next** is enabled.
:::

---

### Step 2: Choose temperature reference

Because pH electrode output depends on temperature, the wizard pairs your pH probe(s) with a temperature sensor.

1. Open the **Temperature reference probe** dropdown and select the temperature probe you will place in the first buffer solution alongside your pH probe.
2. Wait for the status text below the dropdown to confirm available probes (for example, `2 temperature probes available.`), then click **Next** (or **Back** to return to Step 1).

::: info How temperature readings are reused
The temperature reference probe stabilizes **once**, at the first buffer solution. Because buffer temperatures are expected to be similar, that first stabilized temperature reading is reused for the remaining calibration points.
:::

---

### Step 3: Calibrate (review setup & reference points)

1. Check the summary box showing your **pH probe target** (e.g., `All pH probes (A1–A6)` or `A1, A3`) and **Temperature reference**.
2. Review or edit the **Reference points**:
   - **Point 1** (default `4.00`), **Point 2** (default `7.00`), and **Point 3** (default `10.00`).
   - Up to **3 points** are supported.
   - Values must be **distinct** and between **`0` and `14`**.
   - Leave **Point 2** and/or **Point 3** blank for a **1-point** or **2-point** calibration.
   - When calibration starts, the wizard automatically orders your reference points from lowest to highest pH.
3. Follow the **Preparation instructions** shown on screen:
   - Pour fresh buffer solutions for your entered reference pH values into clean containers, along with distilled water for rinsing.
   - Rinse the selected pH probe(s) and temperature reference probe with distilled water and gently blot dry.
4. Click **Calibrate** to start the live calibration session (or **Back** / **Cancel**).

---

### Step 4: Calibration tasks

Each selected pH probe appears as a task card (`A1` / `pH Probe 1`, etc.) and runs sequentially. The subtitle at the top tracks overall progress (for example, `Temperature reference: <probe> · 0/6 completed`).

For each probe, the wizard guides you through these substeps using a circular countdown ring and a live SSE chart:

1. **Prepare (`7s` countdown)**
   - *Prepare temperature sensor and pH probe*: Get both probes ready before placing them in the first buffer.
2. **Put temperature sensor in the first buffer (first buffer only)**
   - Place the temperature sensor in the first buffer solution.
   - After an initial `4s` countdown, the circular ring switches to `…` and the wizard watches the live temperature chart (`-- °C`) until **5 consecutive samples** stay within **`0.15 °C`**.
3. **Dip pH probe into each buffer (for each reference point)**
   - Dip the active pH probe into the prompted buffer solution (ordered from lowest to highest pH).
   - After an initial `3s` countdown, the wizard watches the live raw pH chart (`-- raw`) until **5 consecutive samples** stay within **`5` raw units**.
4. **Clean probes between buffers (`9s` countdown)**
   - Between reference points, rinse both the pH probe and the temperature sensor thoroughly with distilled water and gently blot dry before moving to the next buffer.

#### Status indicators & controls during Step 4

- **Task card status**: Each probe card shows **`Pending`**, **`Active`**, **`Saving...`**, **`Saved`**, or **`Save failed: <error>`**.
- **Live SSE chart status**: Displays the stream state (`Connecting to live stream...`, `Waiting for device...`, `Connected`, `Live SSE`, or an error message) alongside the latest reading.
- **Pause / Resume**: Temporarily freezes the countdown timer and stabilization checks if you need extra time to rinse or swap buffers. Click **Resume** when ready.
- **Proceed anyway**: Appears below the live chart during temperature and pH stabilization substeps. Once at least **one** live sample has arrived (and while not paused), you can click **Proceed anyway** to accept the latest reading immediately instead of waiting for 5-sample stabilization.
- **Cancel**: Stops the active stream and resets the wizard back to Step 1 with default settings.

::: warning Use "Proceed anyway" with care
Skipping stabilization records the latest reading right away. Only use **Proceed anyway** if you can see on the live chart that the sensor has settled or if you intentionally want a quick reading.
:::

---

## Saving & Finishing

- As soon as a probe completes its final reference point, AdvancedProber Platform automatically saves the calibration points (`reference_ph`, `raw_value`, and `temperature`) to the server.
- Watch the task card status change from **`Active`** → **`Saving...`** → **`Saved`** (if saving fails, an error message appears on the card).
- Once every probe is finished, **Pause** and **Cancel** are replaced by **Restart calibration**, which returns you to Step 1 if you want to calibrate another batch.

::: tip Verify your calibration
After saving, open [pH Monitoring](./ph-monitoring.md) (**All probes** or **Per probe**) to confirm that new readings appear as calibrated pH values without red diagonal hatching.
:::
