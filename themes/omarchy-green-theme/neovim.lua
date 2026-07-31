return {
  {
    "bjarneo/aether.nvim",
    branch = "v3",
    name = "aether",
    priority = 1000,
    opts = {
      colors = {
        bg         = "#0b0e0a",
        dark_bg    = "#080b08",
        darker_bg  = "#060705",
        lighter_bg = "#232623",

        fg         = "#c1d0b9",
        dark_fg    = "#919c8b",
        light_fg   = "#cad7c4",
        bright_fg  = "#d1dccb",
        muted      = "#686660",

        red        = "#688457",
        yellow     = "#809c74",
        orange     = "#7f9670",
        green      = "#688360",
        cyan       = "#88a580",
        blue       = "#92ae8a",
        purple     = "#688558",
        brown      = "#4c5a43",

        bright_red    = "#89ab6e",
        bright_yellow = "#a2c48f",
        bright_green  = "#89a97b",
        bright_cyan   = "#aacd9c",
        bright_blue   = "#b5d6a7",
        bright_purple = "#89ac6f",

        accent               = "#92ae8a",
        cursor               = "#c1d0b9",
        foreground           = "#c1d0b9",
        background           = "#0b0e0a",
        selection             = "#232623",
        selection_foreground = "#c1d0b9",
        selection_background = "#232623",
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
