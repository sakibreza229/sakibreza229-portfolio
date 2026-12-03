---
title: Keeping My Neovim Config Fast and Minimal
date: 2026-02-11T16:00:00Z
lang: en
duration: 5min
---

It is easy to turn Neovim into a slow IDE by installing forty plugins you barely use. Over time, I stripped my configuration down to the essentials so startup stays under 30ms and every keybinding feels intentional.

## Built-in Features First

Modern Neovim ships with a lot out of the box—built-in LSP client, Treesitter highlighting, `vim.diagnostic`, and solid completion primitives. Before adding a plugin, I always ask whether a 10-line Lua snippet or built-in option already solves the problem.

```lua
vim.opt.number = true
vim.opt.relativenumber = true
vim.opt.ignorecase = true
vim.opt.smartcase = true
vim.opt.signcolumn = 'yes'
vim.opt.updatetime = 250
```

## Lazy-Load Everything Non-Essential

If a plugin is only needed for a specific filetype or command, it should not load at startup. Measuring startup time keeps you honest:

```bash
nvim --startuptime startup.log +q && tail -n 15 startup.log
```

## What Actually Stays

My daily setup revolves around just a handful of tools:

1. **LSP + Treesitter** for navigation, diagnostics, and syntax-aware editing.
2. **Fuzzy finder** (`telescope` or `fzf-lua`) for jumping to files and grep results instantly.
3. **Git signs** for inline diff hunks and quick staging.

Everything else is noise. A fast editor gets out of your way so you can focus on the code.
