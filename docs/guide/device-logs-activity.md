# Device Logs & Activity

The **Device logs** menu and **Device activity** page help you monitor hardware health, boot cycles, diagnostic telemetry, and request traffic over time.

## Device Logs Overview

Expand **Device logs** in the left sidebar to access four diagnostic views:

![Device logs overview](/media/device-logs.png)

---

### 1. Boot History (`#device-boots`)

**Boot history** lists every recorded device boot with its **Boot ID**, **Device time**, and **Received time** (all in UTC).

1. Click any column header (**Boot ID**, **Device time**, or **Received time**) to sort ascending or descending, or click **Refresh** to reload.
2. **Click any row** to open the **Boot record** slide-over panel on the right.
3. Inside the **Boot record** panel, inspect the **Record ID**, **Boot ID**, **Device time**, **Received time**, **Last modified**, and the full **Wake-up log** captured when the device started.

---

### 2. Hourly Diagnostics (`#hourly-diagnostics`)

**Hourly diagnostics** displays periodic health reports sent by the device, with columns for **ID**, **Boot ID**, **Report type**, **Uptime**, **Free SRAM**, **Duration**, **Device time**, and **Received time**.

1. Use **Search boot IDs...** to filter reports by boot ID, click any column header to sort, or click **Refresh** to reload.
2. **Click any row** to open the **Hourly diagnostic** slide-over panel on the right with the complete structured report, including nested fields, color-coded health flags (**Yes** / **No**), and per-probe diagnostic tables.

---

### 3. Probe Activity (`#device-logs-events`)

**Probe activity** visualizes how often each probe reported over five-minute buckets.

1. Set a custom **From date** (`YYYY-MM-DD`), **From time (UTC)** (`HH:MM`), **To date** (`YYYY-MM-DD`), and **To time (UTC)** (`HH:MM`) range and click **Load activity**—or click a **Quick range** button: **Last 6 hours**, **Last 24 hours**, or **Last 7 days**.
2. Review the four summary tiles at the top: **Total activity**, **Active probes**, **Active buckets**, and **Timeline coverage**.
3. Below the summary, **Activity by probe** shows one bar-chart card per active probe, followed by a summary table (**Probe ID**, **Total activity**, **Active buckets**, **Last activity (UTC)**).

#### Synchronized Hover Across All Probe Cards

Hover your mouse over any bar chart in **Activity by probe** to inspect a specific five-minute bucket:

- Every visible probe card highlights the **same time bucket** simultaneously with a vertical crosshair, highlighted bar, and dot.
- Each card displays its own tooltip with the **exact activity count** and **UTC timestamp** for that bucket, making it easy to spot which probes went silent or spiked at the exact same moment.

![Synchronized hover across probe activity cards](/media/device-logs-hover.gif)

::: tip Exporting individual probe activity charts
Each probe card has a **`⋮`** export menu in the corner so you can save that probe's activity chart as a PNG (**Save image**, **Save image (large)**, **Save image (custom)**), **Save as Excel**, or **Save as CSV**.
:::

---

### 4. Errors & Warnings (`#device-logs-errors`)

**Errors & warnings** separates probe health alerts into two side-by-side panels: **Errors** and **Warnings**.

1. **Filter by time (optional)**: Enter **From date**, **From time (UTC)**, **To date**, and **To time (UTC)** and click **Apply range**, or click **Clear** to remove the range filter. *(By default, the last 24 hours in UTC are loaded.)*
2. **Switch status tabs**:
   - **Open** — active alerts that have not been acknowledged yet.
   - **Acknowledged** — alerts that an operator has already reviewed.
3. **Search, sort, and refresh**: Each panel has its own search box (**Search probe, boot, code, or message**), sort dropdown (**Newest first**, **Oldest first**, **Probe ID**, **Boot ID**, **Code**, **Message**, **Record ID**), **Refresh** button, and pagination (`20`, `50`, `100`, or `200` items per page).
4. **Acknowledge or Reopen**:
   - On an **Open** log card, click **ACK** to mark it acknowledged (it moves to the **Acknowledged** tab).
   - On an **Acknowledged** log card, click **REOPEN** to move it back to **Open**.

---

## Device Activity (`#device-activity`)

Click **Device activity** in the left sidebar to view combined request traffic across all device endpoints.

![Device activity chart and breakdown](/media/device-activity.png)

1. Choose a UTC time range (**From date**, **From time (UTC)**, **To date**, **To time (UTC)**) and click **Load activity**, or click a **Quick range** button (**Last 6 hours**, **Last 24 hours**, or **Last 7 days**).
2. Review the summary tiles: **Total activity**, **Activity streams**, **Active buckets**, and **Timeline coverage**.
3. Hover over the **Activity by five-minute bucket** bar chart to see a **top-anchored breakdown tooltip** showing:
   - Total request count (for example, `120 requests`) and exact UTC timestamp for that five-minute bucket.
   - A per-endpoint breakdown (`[endpoint]`) listing how many **boot IDs** (and any legacy data) contributed requests, sorted from highest to lowest.
4. Scroll down to the table to inspect **Endpoint**, **Boot ID**, **Total requests**, **Active buckets**, and **Last activity (UTC)** for each stream.
5. Use the **`⋮`** menu on the **Activity by five-minute bucket** chart card to export the chart as a PNG, Excel, or CSV file.
