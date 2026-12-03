---
title: Bulletproof System Rollbacks with Btrfs and Snapper on Arch
date: 2026-08-05T14:00:00Z
lang: en
duration: 5min
---

The single best safety net you can give an Arch Linux installation is automatic filesystem snapshots before every `pacman` transaction. With **Btrfs** and **Snapper**, rolling back a bad kernel or driver update takes less than a minute.

## Subvolume Layout

I keep `@` for `/` and `@home` for `/home` as separate Btrfs subvolumes, plus `@var_log` and `@pkg` so logs and the pacman cache are never wiped out during a root rollback.

```text
/         -> @
/home     -> @home
/var/log  -> @var_log
/var/cache/pacman/pkg -> @pkg
```

## Automatic Snapshots on Every Update

Installing `snapper` alongside `snap-pac` hooks directly into `pacman` via libalpm hooks. Every time you install, upgrade, or remove a package, `snap-pac` creates a pre- and post-transaction snapshot automatically.

```bash
sudo pacman -S snapper snap-pac
sudo snapper -c root create-config /
```

You can also pair it with `grub-btrfs` or `limine` so bootable snapshots show up right in your bootloader menu. If an update ever prevents the system from reaching a display manager, you just reboot, pick the previous snapshot, and run:

```bash
sudo snapper rollback
```

No live USB rescue session, no chrooting, and no panic.
