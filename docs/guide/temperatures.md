# Temperatures

The **Temperatures** section lets you watch live sensor streams, compare historical trends across probes, groups, or tags, inspect exact readings in a table, and export your data to CSV or Excel.

## Temperature Views in the Sidebar

Expand **Temperatures** in the left sidebar to switch between seven views:

| Sidebar Item | Route | Best For |
| :--- | :--- | :--- |
| **Realtime** | `#temperatures-realtime` | Watching live temperature readings stream in over MQTT as they arrive. |
| **All probes** | `#temperatures` | Comparing every probe side-by-side on individual charts with a shared Y-axis. |
| **Per probe** | `#temperatures-per-probe` | Focusing on a single probe's chart and detailed acquisition table. |
| **All groups** | `#temperatures-all-groups` | Comparing multi-probe charts organized by probe group. |
| **Per group** | `#temperatures-per-group` | Inspecting all probes inside one specific group. |
| **All tags** | `#temperatures-all-tags` | Comparing multi-probe charts organized by probe tag. |
| **Per tag** | `#temperatures-per-tag` | Inspecting all probes that share one specific tag. |

::: info Choosing a probe, group, or tag
When you open **Per probe**, **Per group**, or **Per tag**, a selector button (**Choose a probe**, **Choose a group**, or **Choose a tag**) appears in the top toolbar. Click it and pick an item from the list to load its data.
:::

---

## Realtime Mode vs. Historical Modes

### Realtime Mode (`#temperatures-realtime`)

![Realtime temperatures view streaming live probe data](/media/temperatures-realtime.png)

1. In the left sidebar, expand **Temperatures** and click **Realtime**.
2. Check the status text in the top-left of the toolbar: it shows your live connection state (for example, `MQTT connected`) and how many probes are actively streaming (or `Waiting for device response...`).
3. Each active probe gets its own chart card that updates automatically as new readings arrive.

::: info Toolbar differences in Realtime mode
The time-range picker is hidden in **Realtime** mode because data streams live rather than being queried from history.
:::

### Historical Modes

![Historical temperatures view with multi-chart grid and toolbar controls](/media/temperatures-historical.png)

All other temperature views (**All probes**, **Per probe**, **All groups**, **Per group**, **All tags**, and **Per tag**) show historical data for a chosen time range. Click **Refresh** at the far right of the toolbar at any time to re-fetch the latest readings for your current range.

---

## Selecting a Time Range

In any historical view, click the time-range button in the top-right toolbar (it defaults to **Last 24 hours**) to open the range menu.

### Quick Ranges

Under **Quick ranges**, click any preset button to load data immediately:
- **Last 5 minutes**
- **Last 6 hours**
- **Last 12 hours**
- **Last 24 hours**
- **Last 48 hours**

### Custom Range (with Time Zone Conversion)

1. Open the time-range menu and scroll to **Custom range**.
2. Click **From date** and **To date** (`YYYY-MM-DD`) to pick your start and end dates.
   - UTC days that contain recorded readings are marked with **red corners** and a small data-point count on the calendar (`Red corners mark UTC days with data.`).
3. Enter **From time** and **To time**, choose **AM** or **PM**, and select your time zone:
   - `UTC (UTC+0)`
   - `WIB (UTC+7)`
   - `WITA (UTC+8)`
   - `WIT (UTC+9)`
4. Click **Apply custom range**.

::: tip Automatic UTC conversion
You do not need to convert Indonesian local times (`WIB`, `WITA`, or `WIT`) to UTC manually. Enter your local date and time, pick your time zone, and the platform converts it to UTC automatically before loading.
:::

---

## Interactive Chart Features

### Synchronized Crosshair & Nearest-Point Markers

![Synchronized crosshair and drag-to-zoom across temperature charts](/media/temperatures-zoom-crosshair.gif)

1. Move your cursor over any chart in the grid.
2. A dashed vertical crosshair appears at the exact same timestamp across **every** visible chart simultaneously.
3. Colored circular markers snap to the **nearest recorded data point** on each line so you can compare exact readings at that moment.

### Drag-to-Zoom & Resetting Zoom

Zooming is intentionally armed by a button so ordinary mouse movement never changes your time window by accident:

1. Click **Zoom** in the top toolbar. The button highlights and its label changes to **Exit zoom**.
2. Click and drag horizontally across any chart to select a narrower time window.
   - A synchronized selection box highlights the same time interval on every visible chart.
3. Release the mouse button to reload the charts and table for that zoomed interval.
4. **To reset zoom**, click the time-range button in the toolbar and choose a preset (such as **Last 24 hours**) or apply a new custom range.

::: tip Cancel zoom without changing the range
If you click **Zoom** by mistake, click **Exit zoom** before dragging to turn zoom mode back off.
:::

### Shared Y-Axis Scaling

In multi-chart views (**All probes**, **All groups**, **All tags**, and multi-probe **Realtime**), every chart uses the same Y-axis temperature range. This makes it easy to compare probes fairly without a steady probe's tiny fluctuations looking as dramatic as a probe with large swings.

Single-chart views (**Per probe**, **Per group**, **Per tag**) automatically scale the Y-axis to fit that single chart's data.

### Non-Overlapping Below-Axis Legend & Synced Chart Labels

In grouped and tagged views (**All groups**, **Per group**, **All tags**, **Per tag**):

- **Below-axis color key & hover legend**: A compact color key sits cleanly below the X-axis so labels never cover the chart lines or axis ticks. When you hover over a chart, the hover legend displays the UTC timestamp and each series' **°C** reading at the nearest point.
- **Synced label dropdown**: Each chart card has a dropdown in its header with three options:
  - **Probe name**
  - **Group name**
  - **Tag name**
  Changing this dropdown on one card automatically updates the labels across all charts in that view.

---

## Toolbar Toggles & Switching Between Charts and Tables

![Toggling Show average, Show heat map, and switching between Charts and Tables](/media/temperatures-toggles-tabs.gif)

### Show Average (`Show average` / `Show all`)

- Available in **All groups**, **Per group**, **All tags**, and **Per tag** (hidden in **Realtime**, **All probes**, and **Per probe**).
- Click **Show average** in the toolbar to combine all probes in each group or tag into a single **Average** temperature line.
- The button text changes to **Show all**—click it again to restore individual probe lines.

### Show Heat Map (`Hide heat map` / `Show heat map`)

- Controls temperature color-shading on cells in the **Tables** tab.
- Enabled by default (the button reads **Hide heat map**). Click **Hide heat map** to turn off cell shading, or **Show heat map** to turn it back on.

### Switching Between `Charts` and `Tables` Tabs

![Temperatures table view with heat map shading and export buttons](/media/temperatures-table.png)

1. Click the **Tables** tab below the toolbar to inspect exact readings in a virtualized table.
   - **Multi-probe views** display a **Timestamp (UTC)** column followed by one column per probe.
   - **Per probe** displays **Acquired at (UTC)**, **Boot ID**, **Temperature**, **Acquisition time**, and **Batch ID**.
2. Click **Export CSV** or **Export Excel** above the table to download the currently loaded data.
3. Click the **Charts** tab at any time to return to the graphs.

::: warning Large time ranges
Very wide time ranges may be truncated by the server for performance. If your data is truncated, narrow the window using **Custom range** or **Zoom** before exporting.
:::
