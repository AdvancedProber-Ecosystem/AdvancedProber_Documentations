# Overview

The **Overview** page (`#overview`) is your starting point in the AdvancedProber Monitoring Platform. It gives you an instant snapshot of your environment: current outside and internal temperatures, how many probes are online, how many readings have been collected, and what every probe is reading right now.

![Overview dashboard showing KPI cards and sensor temperature heatmap](/media/overview.png)

## Navigating to Overview

1. Open the AdvancedProber Monitoring Platform.
2. In the left sidebar, click **Overview** (`#overview`).
   - By default, **Overview** is the first page you see after signing in.

## Understanding the Four KPI Cards

At the top of the **Overview** page, four summary cards give you a quick health check:

| Card | What It Shows | Extra Details |
| :--- | :--- | :--- |
| **Outside temperature** | The latest exterior temperature reading in **°C** | Shows how recently it updated (for example, `Updated just now` or `Updated 2 minutes ago`). |
| **Internal temperature** | The latest interior temperature reading in **°C** | Shows how recently it updated. |
| **Active probes** | Total number of probes currently active | Updates alongside the latest temperature batch. |
| **Data points captured** | Cumulative count of temperature readings recorded | Formatted with locale separators (for example, `12,450`) for readability. |

::: tip Inspect exact timestamps
Hover your mouse over the relative update text (such as `Updated 1 minute ago`) on any KPI card to see a tooltip with the exact **Server received** / **Batch received** and **Device acquired** / **Device timestamp** values.
:::

::: info Missing readings
If a sensor or batch has not reported yet, the card displays `-` until the next reading arrives.
:::

## Reading the Sensor Temperature Heat Map

Below the KPI cards is the **Sensor temperature heatmap** (`#probe-heatmap`). It arranges every probe into a responsive grid of color-coded tiles so you can spot hot or cold areas at a glance.

Each tile displays three pieces of information from top to bottom:
1. **Probe nickname** at the top (or `Unknown probe` if no nickname has been set).
2. **Probe ID** in the middle (or `—` if unavailable).
3. **Current temperature** in **°C** at the bottom (or `—` if no reading is available).

### How the Colors Work

Tiles are shaded across five temperature bands relative to the current minimum and maximum temperatures across your probes:

1. **Blue** — Coldest readings
2. **Cyan** — Cool readings
3. **Green** — Moderate readings
4. **Amber** — Warm readings
5. **Red** — Hot readings

::: tip Quick visual check
Because the color scale adapts to the current minimum and maximum range of your probes, outliers stand out immediately—even if all probes are within a narrow temperature band.
:::

## Next Steps

- Ready to watch live readings stream in, zoom into historical trends, or export data? Continue to the [Temperatures guide](./temperatures.md).
