---
title: Dotfile - Sakib Reza
display: ''
description: Sakib Reza's Arch Linux & Hyprland dotfile
art: plum
changelog:
  - badge: 'v1.1'
    title: 'Hyprland window rules, terminal theme & CraftFetch integration'
    date: '2026-12-03'
    platform: 'Arch Linux'
    path: 'https://github.com/sakibreza229/dotfiles'
  - badge: 'v1.0'
    title: 'Initial GNU Stow setup for Hyprland, Neovim & Zsh'
    date: '2026-11-15'
    platform: 'Initial'
    path: 'https://github.com/sakibreza229/dotfiles'
---

<SubNav />

[[toc]]

<div slide-enter>

<div i-ri-git-branch-line mr2 />
<span op50>Maintained with GNU Stow at <a href="https://github.com/sakibreza229/dotfiles" target="_blank">GitHub</a></span>

</div>

<div slide-enter border="~ base rounded-lg rounded" shadow mt-10 flex="~ col gap-2" of-hidden>
  <div p4 mb--2>
    <div i-ri-terminal-box-line mr1 />
    Walkthrough of my <a href="https://github.com/sakibreza229/dotfiles" target="_blank">Arch Linux + Hyprland</a> dotfile.
  </div>
  <div aspect="16/9" relative>
    <!-- Replace VIDEO_ID in src with your YouTube video ID -->
    <iframe
      class="aspect-16/9 h-full w-full"
      src="https://www.youtube.com/embed/VIDEO_ID"
      title="YouTube video player"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
    />
  </div>
</div>

## Overview

This is my single primary dotfile repository for **Arch Linux** and **Hyprland**, kept minimal, modular, and easy to reproduce on a fresh install: [github.com/sakibreza229/dotfiles](https://github.com/sakibreza229/dotfiles).

## Features

- **Hyprland (Wayland)**: Keyboard-first tiling layout, clean animations, and custom workspace bindings.
- **Terminal & Prompt**: Kitty / Alacritty paired with Zsh, Starship, and [CraftFetch](https://github.com/sakibreza229/CraftFetch).
- **Minimal Neovim**: Fast Lua config with built-in LSP, Treesitter, and fuzzy finding.
- **GNU Stow Structure**: Symlink-based packages so individual configs can be enabled or removed cleanly.

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/sakibreza229/dotfiles.git ~/dotfiles
cd ~/dotfiles

# 2. Symlink all configs (or pick specific folders)
stow */
```

## Changelog

<ListPosts :posts="frontmatter.changelog" />
