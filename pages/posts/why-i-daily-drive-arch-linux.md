---
title: Why I Daily Drive Arch Linux
date: 2026-10-18T10:00:00Z
lang: en
duration: 4min
---

People often assume running Arch Linux means spending every weekend fixing a broken system. In practice, my Arch setup has been the most predictable workstation I have ever used—precisely because I know every piece that went into it.

## Simplicity by Subtraction

When you install Arch, you start with a minimal base system and add only what you actually need. There are no background services you never asked for, no snap/flatpak wrappers injected behind your back, and no mystery configuration layers overriding your changes.

```bash
# Check every explicitly installed package on the system
pacman -Qqe
```

Keeping the explicit package list small makes debugging straightforward. If something behaves unexpectedly, there are very few moving parts to inspect.

## The Rolling Release Advantage

Instead of waiting six months for a major release and dealing with a risky distribution upgrade, Arch delivers small, continuous updates.

- **Fresh compilers and toolchains**: `gcc`, `clang`, `rustup`, `neovim`, and kernel updates land quickly without third-party PPAs.
- **Clean packaging**: Upstream software is packaged close to how its authors intended, with minimal distro-specific patching.
- **The Arch Wiki**: Even if you run another distro, you probably end up reading the Arch Wiki anyway. Everything is documented clearly.

## Keeping It Reliable

A rolling release stays rock-solid if you follow a few simple habits:

1. Read the [Arch Linux news](https://archlinux.org/news/) before running `pacman -Syu` after a long break.
2. Never do partial upgrades (`pacman -Sy <pkg>` without `-u`).
3. Periodically clean orphaned packages and old cache entries with `paccache -r`.

Once those habits become second nature, Arch stops feeling "bleeding edge" and starts feeling effortless.
