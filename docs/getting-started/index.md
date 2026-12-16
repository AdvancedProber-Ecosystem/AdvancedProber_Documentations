# Introduction & Setup

Welcome to **AdvancedProber Monitoring Platform**! Whether you are monitoring a single probe or managing an entire fleet of temperature and pH sensors, this guide walks you through everything you need to know from the moment you open the app.

## What is AdvancedProber?

**AdvancedProber Monitoring Platform** is a desktop application for monitoring, calibrating, and managing connected temperature and pH probes. From one workspace, you can:

- Watch **live (realtime)** temperature and pH readings as they arrive.
- Explore **historical charts and tables** by probe, group, or tag.
- **Calibrate pH probes** to keep measurements accurate.
- Track **operator events**, **raw sensor readings**, and **device health logs**.
- Export charts and data for sharing or record-keeping.

![AdvancedProber Overview Dashboard](/media/overview.png)
*The main AdvancedProber Monitoring Platform workspace after login.*

---

## First Launch & License Activation

The first time you open AdvancedProber, a **License Activation** window appears before the main dashboard opens.

1. **Automatic check:** On startup, the app first shows **Validating your license** (*"Please wait while we securely verify your license."*). If you already activated a valid license on this computer, it skips straight to logging you in.
2. **Enter your key:** If no active license is found, you will see **Activate your license** (*"Enter your license key to continue."*).
   - Type or paste your key into the **License Key** field (formatted like `XXXX-XXXX-XXXX-XXXX`).
   - Click **Activate** (or press **Enter**). The button changes to **Verifying...** with a spinner while your key is checked.
3. **If something goes wrong:**
   - An error banner appears explaining what happened (for example, *"Unable to validate the license online. Check your connection and retry."* if your internet connection is unavailable, or a message if the key is invalid).
   - Check your connection or license key and click **Retry** to try again. (If you leave the **License Key** box empty and click **Retry**, AdvancedProber re-checks your previously saved license.)

::: warning Security & Tampering Alerts
If the licensing engine detects a signature failure or tampering, the app returns to the **License Activation** window and displays a **Security Alert** banner. If this happens, contact your administrator or support team before continuing.
:::

::: tip Need to close the activation window?
You can click the close (**×**) button in the top-right corner of the **License Activation** window at any time to exit the application cleanly.
:::

---

## Connecting to the Server Host

Once your license is verified, AdvancedProber automatically connects to the configured server host—you do **not** need to type in a server address, IP, or port manually.

During this step, you will see one of two brief loading screens:

- **Preparing secure login** (*"Establishing an authenticated server session…"*): Shown in the **License Activation** window while the app starts an authenticated session with the server.
- **Logging in...**: Shown in the main **AdvancedProber Monitoring Platform** window with a progress bar (starting at `0% · Starting secure login`) while the dashboard loads your protected data.

As soon as the connection finishes, the main dashboard opens on the **Overview** page and your left navigation sidebar appears.

---

## Automatic Updates

AdvancedProber checks for updates automatically when the dashboard starts and every **4 minutes** while you work—no manual downloads required.

When an update is available, an **Updating AdvancedProber** notification card appears with a progress bar:

1. **Downloading:** Shows `Downloading version <version>...` (or `Downloading update (<percent>%)...`) along with the download percentage (`0%` to `100%`).
2. **Applying:** Briefly displays `Applying version <version>...` (or `Applying update...`) at `100%` while preparing the new version.
3. **Ready to restart:** Changes to a green success notification (`Update <version> installed. Restart to apply.`) with a **Restart now** button.
   - Click **Restart now** (the button changes to **Restarting...**) whenever you are ready to relaunch into the new version.
   - If you are in the middle of something, you can close the notification and restart later.

::: info What if an update check fails?
If your network drops during an update check, AdvancedProber shows a brief notice (*"Update failed. Continuing normally."*) that automatically disappears after a few seconds, letting you keep using the app without interruption.
:::

---

## Next Steps

Ready to explore the workspace? Take the [Interface & Navigation Tour](/getting-started/navigation-tour) to learn what every item in the left sidebar does.
