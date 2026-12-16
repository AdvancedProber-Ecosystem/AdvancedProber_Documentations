import { defineConfig } from "vitepress";

export default defineConfig({
  base: "/AdvancedProber_Documentations/",
  title: "AdvancedProber Docs",
  description: "Beginner-friendly guide to AdvancedProber Monitoring Platform",
  cleanUrls: true,
  ignoreDeadLinks: true,

  themeConfig: {
    search: {
      provider: "local",
    },

    nav: [
      { text: "Home", link: "/" },
      { text: "Getting Started", link: "/getting-started/" },
      { text: "User Guide", link: "/guide/overview" },
    ],

    sidebar: [
      {
        text: "Getting Started",
        collapsed: false,
        items: [
          { text: "Introduction & Setup", link: "/getting-started/" },
          {
            text: "Interface & Navigation Tour",
            link: "/getting-started/navigation-tour",
          },
        ],
      },
      {
        text: "Monitoring & Analysis",
        collapsed: false,
        items: [
          { text: "Overview Dashboard", link: "/guide/overview" },
          { text: "Temperature Monitoring", link: "/guide/temperatures" },
          { text: "pH Monitoring", link: "/guide/ph-monitoring" },
          { text: "pH Calibration", link: "/guide/ph-calibration" },
        ],
      },
      {
        text: "Fleet & Data Management",
        collapsed: false,
        items: [
          { text: "Probes, Groups & Events", link: "/guide/probes-groups-events" },
          { text: "Raw Data Inspector", link: "/guide/raw-data" },
          { text: "Device Logs & Activity", link: "/guide/device-logs-activity" },
          { text: "Export Tools & Settings", link: "/guide/export-and-settings" },
        ],
      },
    ],

    docFooter: {
      prev: "Previous",
      next: "Next",
    },

    outline: {
      level: [2, 3],
      label: "On this page",
    },

    footer: {
      message: "Beginner-friendly documentation for AdvancedProber Monitoring Platform",
    },
  },
});
