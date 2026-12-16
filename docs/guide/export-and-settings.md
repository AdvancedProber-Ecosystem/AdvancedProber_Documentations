# Export & Settings

AdvancedProber Platform lets you export charts as watermarked PNG images and export chart or table data as Excel (`.xlsx`) or CSV (`.csv`) files. You can also configure your default image save behavior in **Settings**.

## Exporting from Any Chart Card (`⋮` Menu)

Every temperature chart card, probe activity card, and device activity card includes a **`⋮`** (three-dot) menu in the corner.

![Chart export overflow menu](/media/export-menu.png)

Click **`⋮`** to choose one of these actions:

- **Save image**: Exports a crisp PNG image of the chart at standard resolution (`1.25x` scale).
- **Save image (large)**: Exports a high-resolution PNG (`3x` scale) suitable for reports and presentations.
- **Save image (start from 0)**: Forces the Y-axis to start from `0` *(available on temperature charts)*.
- **Save image (custom)**: Opens the **Save image (custom)** modal for full control over destination, events, resolution, and notes.
- **Save as Excel**: Exports the chart's underlying data to an `.xlsx` spreadsheet with human-readable headers.
- **Save as CSV**: Exports the chart's underlying data to a `.csv` file with programmatic snake_case headers (for example, `timestamp_utc` and `temperature_c`).

### Using the Custom Image Export Modal

![Custom chart export modal](/media/export-chart-modal.gif)

When you click **Save image (custom)**, the modal (`#chart-export-custom-modal`) gives you four options:

1. **Save location**: Choose **Default (Documents / AdvancedProber-Platform)** or **Custom** (then click **Browse** next to **Custom folder** to pick any folder).
2. **Show events**: Checked by default. Uncheck if you want a clean chart without operator event overlays.
3. **High resolution (large)**: Check to export at `3x` scale.
4. **Custom notes (optional)**: Type a note that will be printed in the bottom-left footer of the exported PNG (`Note: ...`).
5. Click **Save** to export (or **Cancel** to close without saving).

### Export Watermarks & Metadata Footer

Every exported PNG automatically includes:
- A subtle centered **AdvancedProber Systems** watermark (with the app logo) over the plot area.
- A **metadata footer** at the bottom showing:
  - **Left side**: Your custom **Note** (if added) and probe/group/tag/scope details.
  - **Right side**: The **AdvancedProber Platform** brand, **Exported at** UTC timestamp, and range metadata.

---

## Exporting from Data Tables

In the **Temperatures** and **pH** views, switch to the **Tables** tab to use the table toolbar export buttons:

- **Export CSV** (`#temperatures-table-export-csv` on Temperatures, `#ph-table-export-csv` on pH)
- **Export Excel** (`#temperatures-table-export-xlsx` on Temperatures, `#ph-table-export-xlsx` on pH)

::: tip When are table export buttons enabled?
The **Export CSV** and **Export Excel** buttons stay disabled while data is loading or when there are no rows in the selected range. Once rows finish loading, both buttons become active.
:::

---

## Application Settings (`#settings`)

Click **Settings** at the bottom of the left sidebar to configure global preferences.

![Settings page](/media/settings.png)

### Image Save Location

Under **Image save location** (`#settings-graph-save-location`), choose where quick chart exports (**Save image**, **Save image (large)**, and **Save image (start from 0)**) are saved:

- **Documents / AdvancedProber-Platform**: Saves PNGs automatically into your `Documents/AdvancedProber-Platform` folder without showing a file dialog each time.
- **Ask every save** *(default)*: Prompts you with a save dialog every time you export a chart image so you can pick the filename and folder.

::: info About Timezones & Server Settings
- **Settings** currently manages **Image save location** (host/server connection settings are not configured here).
- **Temperatures** and **pH** custom time-range pickers include per-field timezone dropdowns (defaulting to **UTC (UTC+0)**).
- **Events**, **Raw data**, **Device logs**, and **Device activity** always operate in **UTC** to keep timestamps consistent across devices.
:::
