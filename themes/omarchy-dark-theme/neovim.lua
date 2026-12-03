return {
  {
    "bjarneo/aether.nvim",
    branch = "v3",
    name = "aether",
    priority = 1000,
    opts = {
      colors = {
        bg         = "#121212",
        dark_bg    = "#0e0e0e",
        darker_bg  = "#090909",
        lighter_bg = "#2a2a2a",

        fg         = "#bbcde1",
        dark_fg    = "#8c9aa9",
        light_fg   = "#c5d5e6",
        bright_fg  = "#ccdae9",
        muted      = "#6b6466",

        red        = "#967b83",
        yellow     = "#9a927a",
        orange     = "#a68f96",
        green      = "#70806c",
        cyan       = "#83a2a3",
        blue       = "#9aa5bb",
        purple     = "#828099",
        brown      = "#64565a",

        bright_red    = "#be9ea8",
        bright_yellow = "#c0b898",
        bright_green  = "#92a58b",
        bright_cyan   = "#a5c9ca",
        bright_blue   = "#bfcae7",
        bright_purple = "#a7a3c4",

        accent               = "#9aa5bb",
        cursor               = "#bbcde1",
        foreground           = "#bbcde1",
        background           = "#121212",
        selection             = "#2a2a2a",
        selection_foreground = "#bbcde1",
        selection_background = "#2a2a2a",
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
