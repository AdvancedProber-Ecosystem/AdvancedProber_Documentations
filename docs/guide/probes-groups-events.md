# Probes, Groups, and Events

Use the **Probes**, **Groups**, and **Events** pages in the left sidebar to organize your sensors, group them by location or rack, and mark important moments directly on your charts.

## Managing Probes (`#probes`)

Click **Probes** in the left sidebar to open the probe inventory table. Each row shows a probe's **Name** (nickname), **Probe ID**, **Tag**, **Placement**, **Created** timestamp, and **Modified** timestamp.

![Probes management table](/media/probes.png)

### Searching, Sorting, and Batch Copying IDs

1. **Search**: Type into the **Search by name, ID, tag, or group...** box at the top of the table to filter probes.
2. **Sort**: Click any sortable column header (**Name**, **Probe ID**, **Tag**, **Created**, or **Modified**) to sort ascending or descending.
3. **Refresh**: Click **Refresh** to reload the latest probe list from the server.
4. **Pagination**: Use the pagination bar at the bottom of the table to switch pages or change how many rows appear per page (`10`, `20`, `50`, or `100`).
5. **Batch copy IDs**: Check the boxes on the left side of one or more probe rows, then click **Copy IDs** in the batch action bar to copy all selected probe IDs to your clipboard (one per line).

### Editing a Probe from the Row Menu (`⋮`)

Click the **`⋮`** (three-dot) menu on the right side of any probe row to choose one of these actions:

- **Rename probe**: Give the probe a friendly **Nickname** (for example, `Freezer-Top`). Leave the **Nickname** field empty and click **Save** to clear the nickname.
- **Rename tag**: Assign or change a short **Tag** (for example, `rack-01`). Click **Save** to apply.
  ::: warning Tag formatting rule
  Tags can only contain **letters, numbers, and dashes (`-`)**. Spaces, symbols, and underscores are not allowed.
  :::
- **Set as interior** / **Set as exterior**: Mark the probe as the designated **Interior** or **Exterior** sensor, then confirm in the dialog. Setting a probe as interior automatically clears the interior role from any other probe (and clears exterior from this probe), and vice versa.
- **Copy probe ID**: Copy just that probe's ID to your clipboard.
- **Assign group**: Opens the **Assign probe to group** picker modal. Use **Search groups...** (or sort by **Group**, **Description**, or **Probes**) to find a group, then click **Assign** next to it. *(The group the probe already belongs to shows **Assigned**.)*
- **Mark as expected** / **Mark as not expected**: Toggle whether the probe is expected to report regularly, then confirm in the dialog.
  ::: tip Why mark a probe as expected?
  When a probe is marked as **expected**, the platform can raise missing-data alerts if that probe stops appearing in temperature batches. Mark spare or retired probes as **not expected** to avoid false alerts.
  :::

---

## Organizing Probes into Groups (`#groups`)

Click **Groups** in the left sidebar to organize probes into logical collections (such as rooms, chambers, or racks). Each row displays **Name**, **Icon**, **Color**, **Probes** (assigned count), **Created**, and **Modified**.

![Groups management table](/media/groups.png)

### Creating and Editing a Group

1. Click **Create group** in the table toolbar.
2. Enter a **Name** (1 to 120 characters, required).
3. Optionally fill in:
   - **Description (optional)** — a short note about what the group monitors.
   - **Icon (optional)** — an icon name (for example, `server`).
   - **Color (optional)** — a hex color code (for example, `#336699`) shown as a color swatch in the table.
4. Click **Create** (or **Save** when editing an existing group).

### Assigning Probes and Viewing Group Details

- **Search & sort**: Use **Search groups...** in the toolbar to filter, click any sortable column header (**Name**, **Icon**, **Color**, **Probes**, **Created**, or **Modified**) to sort, or click **Refresh** to reload.
- **Expand a row**: Click the expand arrow on the left side of any group row to view its **Description** and **Assigned probes** count.
- **Manage assigned probes**: Click the **`⋮`** overflow menu on a group row and select **Manage assigned probes**. In the picker modal, use **Search probes...** (or sort by **Probe**, **Probe ID**, or **Current group**) and click **Assign** or **Unassign** next to each probe.
- **Edit group**: Open **`⋮` → Edit group** to update the **Name**, **Description (optional)**, **Icon (optional)**, or **Color (optional)**, then click **Save**.
- **Delete group**: Open **`⋮` → Delete group** and click **Delete** to confirm.
  ::: info Probes are never deleted
  Deleting a group only removes the group container. All probes inside it are kept and become **Ungrouped**.
  :::

---

## Annotating Charts with Events (`#events`)

Click **Events** in the left sidebar to create operator annotations—such as maintenance windows, door openings, or calibration runs—that appear directly on temperature charts. The table lists **Type** (**Point** or **Range**), **Title**, **Starts (UTC)**, **Ends (UTC)**, and **Updated**.

![Operator events table](/media/events.png)

### Creating a Point or Range Event

1. Click **Create event** in the toolbar to open the **Create event** modal.
2. Choose the **Event type**:
   - **Point**: Marks a single moment in time (only **Start date (UTC)** and **Start time (UTC)** are shown).
   - **Range**: Marks a span of time with both **Start** and **End** date/time fields.
3. Enter a **Title** and, optionally, a **Description (optional)** and **Color (optional)** hex code (a color is pre-filled for you automatically).
4. Set **Start date (UTC)** (`YYYY-MM-DD`) and **Start time (UTC)** (`HH:MM`). If you chose **Range**, also set **End date (UTC)** and **End time (UTC)**.
5. Click **Save**.

::: warning Event times are always UTC
All event start and end timestamps in the **Events** table and modal use **UTC** so they line up consistently across devices and exported charts.
:::

### Searching, Editing, and Deleting Events

- **Search & paginate**: Type into **Search events...** to filter by title, description, or type (**Point** / **Range**), click **Refresh** to reload, or use the pagination bar at the bottom (`20`, `50`, `100`, or `200` rows per page).
- **Edit or Delete**: Click **`⋮`** on any event row and choose **Edit** to update its details, or **Delete** (then confirm **Delete** in the **Delete event** dialog) to permanently remove it.
