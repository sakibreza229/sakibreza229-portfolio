---
title: Managing Dotfiles Cleanly with GNU Stow
date: 2025-07-09T13:00:00Z
lang: en
duration: 4min
---

There are dozens of dotfile managers out there, yet **GNU Stow** remains my favorite. It has zero magic, uses plain symlinks, and keeps your entire configuration in a single Git repository.

## How Stow Works

Inside `~/dotfiles`, each top-level directory mirrors the structure of `$HOME`:

```text
~/dotfiles/
├── zsh/
│   └── .zshrc
├── nvim/
│   └── .config/
│       └── nvim/
│           └── init.lua
└── git/
    └── .gitconfig
```

Running `stow` from `~/dotfiles` creates symlinks in `$HOME` automatically:

```bash
cd ~/dotfiles
stow zsh nvim git
```

## Why It Scales Well

- **Selective adoption**: On a minimal server, you can `stow zsh git` without pulling in desktop window manager configs.
- **Instant edits**: Because `~/.config/nvim/init.lua` is a symlink into `~/dotfiles`, every edit is immediately tracked by `git status`.
- **Easy removal**: `stow -D nvim` cleanly removes only the symlinks belonging to `nvim`.

On a fresh Arch install, getting my entire terminal, shell, and editor environment back takes two commands: `git clone` and `stow`.
