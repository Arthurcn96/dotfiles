return {
  {
    "bjarneo/aether.nvim",
    branch = "v3",
    name = "aether",
    priority = 1000,
    opts = {
      colors = {
        bg         = "#171a18",
        dark_bg    = "#111412",
        darker_bg  = "#0c0d0c",
        lighter_bg = "#2e312f",

        fg         = "#d4d5d5",
        dark_fg    = "#9fa0a0",
        light_fg   = "#dadbdb",
        bright_fg  = "#dfe0e0",
        muted      = "#6b8071",

        red        = "#7db085",
        yellow     = "#e0d480",
        orange     = "#91bc97",
        green      = "#b8c082",
        cyan       = "#c5e8c5",
        blue       = "#7dd2b8",
        purple     = "#b5c9a4",
        brown      = "#57715b",

        bright_red    = "#8cc098",
        bright_yellow = "#f2e590",
        bright_green  = "#cdd590",
        bright_cyan   = "#d8f5d8",
        bright_blue   = "#92e2c8",
        bright_purple = "#c8dab8",

        accent               = "#7dd2b8",
        cursor               = "#d4d5d5",
        foreground           = "#d4d5d5",
        background           = "#171a18",
        selection             = "#2e312f",
        selection_foreground = "#d4d5d5",
        selection_background = "#2e312f",
      },
    },
  },
  {
    "LazyVim/LazyVim",
    opts = {
      colorscheme = "aether",
    },
  },
}
