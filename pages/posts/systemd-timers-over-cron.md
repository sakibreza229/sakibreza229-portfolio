---
title: Replacing Cron with systemd User Timers
date: 2026-05-19T09:00:00Z
lang: en
duration: 4min
---

For years, `crontab -e` was my default answer for anything that needed to run on a schedule. On a modern Linux desktop, however, **systemd user timers** are cleaner, easier to debug, and handle missed runs gracefully.

## Why Timers Win

- **Structured logs**: Every run goes straight into `journalctl --user -u <unit>` with timestamps and exit codes.
- **Persistent schedules**: With `Persistent=true`, if your laptop was asleep when a job was supposed to run, it runs as soon as you wake it up.
- **Environment isolation**: No more guessing why `$PATH` or SSH agent variables are missing inside a cron shell.

## A Minimal Example

Suppose you want to run a local backup script every day at 02:00. Create two files under `~/.config/systemd/user/`:

```ini
# backup.service
[Unit]
Description=Daily local backup

[Service]
Type=oneshot
ExecStart=%h/.local/bin/backup.sh
```

```ini
# backup.timer
[Unit]
Description=Run daily backup

[Timer]
OnCalendar=*-*-* 02:00:00
Persistent=true

[Install]
WantedBy=timers.target
```

Enable and verify it:

```bash
systemctl --user daemon-reload
systemctl --user enable --now backup.timer
systemctl --user list-timers
```

You get visibility, reliable catch-up behavior, and proper logging out of the box.
