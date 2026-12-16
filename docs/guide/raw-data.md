# Raw Data

When you need to inspect exact, unaggregated temperature readings directly from the database—for auditing, debugging, or copying CSV rows—use the **Raw data** section in the left sidebar.

![Raw data view](/media/raw-data.png)

## Choosing a Raw Data Mode

Expand **Raw data** in the left sidebar and pick one of the four modes:

| Sidebar Item | Route | What It Loads |
| --- | --- | --- |
| **By probe** | `#raw-data-probe` | Readings for **one selected probe** within a UTC time range. |
| **By date and time** | `#raw-data-datetime` | Readings for **all probes** within a UTC time range. |
| **By group** | `#raw-data-group` | Readings for **every probe in one group** within a UTC time range. |
| **By tag** | `#raw-data-tag` | Readings for **every probe with a specific tag** within a UTC time range. |

## Step-by-Step: Loading Raw Readings

1. Open one of the four **Raw data** pages from the sidebar.
2. Select your target (if required):
   - **By probe**: Click **Choose a probe** to open the **Choose a probe** picker modal, search by probe name, ID, tag, or group, and click **Select**.
   - **By group**: Click **Choose a group** to open the **Choose a group** picker modal, search by group name or description, and click **Select**.
   - **By tag**: Click **Choose a tag** to open the **Choose a tag** picker modal, search tags, and click **Select**.
   - **By date and time**: No picker is shown because all probes are included automatically.
3. Check the **From date**, **From time (UTC)**, **To date**, and **To time (UTC)** fields.
   ::: tip Default 24-hour range & remembered selections
   - When you first open a Raw data view, the date and time fields are automatically pre-filled with the **last 24 hours in UTC**.
   - When switching between **By probe** and **By date and time**, the app remembers the date/time values (and selected probe) you entered for each mode.
   :::
4. Click **Load raw data** (or **Load all probes** in **By date and time** mode).

::: warning Validating your selection and UTC range
- You must pick a target first in **By probe**, **By group**, or **By tag** mode (otherwise you will see `Choose a probe first.`, `Choose a group first.`, or `Choose a tag first.`).
- Both **From** and **To** dates (`YYYY-MM-DD`) and times (`HH:MM`) must be valid **UTC** values.
- **From** must be earlier than **To**, otherwise an error banner appears (`From must be earlier than To.`).
:::

## Understanding the CSV Output

The results appear in a scrollable monospace CSV block directly below the controls.

- **By probe** includes these 9 columns:
  `id`, `boot_id`, `batch_id`, `temperature`, `acquired_at`, `batch_timestamp`, `acquisition_time_ms`, `acquisition_time_per_probe_ms`, `created_at`
- **By date and time**, **By group**, and **By tag** include **`probe_id`** right after `id` (10 columns total):
  `id`, `probe_id`, `boot_id`, `batch_id`, `temperature`, `acquired_at`, `batch_timestamp`, `acquisition_time_ms`, `acquisition_time_per_probe_ms`, `created_at`

| Column | Meaning |
| --- | --- |
| `id` | Unique database row ID for the reading. |
| `probe_id` | Probe identifier *(included in **By date and time**, **By group**, and **By tag** views)*. |
| `boot_id` | Device boot session ID active when the reading was taken. |
| `batch_id` | Batch identifier grouping readings collected together. |
| `temperature` | Recorded temperature value. |
| `acquired_at` | Timestamp when the probe reading was acquired. |
| `batch_timestamp` | Timestamp of the acquisition batch. |
| `acquisition_time_ms` | Total time (in milliseconds) for the batch acquisition. |
| `acquisition_time_per_probe_ms` | Average acquisition time (in milliseconds) per probe. |
| `created_at` | Timestamp when the server stored the reading. |

::: info Looking for downloadable Excel or formatted CSV files?
If you want a downloadable `.xlsx` or `.csv` file with friendly headers instead of raw database rows, use the **Export CSV** / **Export Excel** buttons or the chart **`⋮`** menu covered in [Export & Settings](./export-and-settings.md).
:::
