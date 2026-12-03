---
title: 'Understanding Linux Signals: SIGTERM vs SIGKILL vs SIGHUP'
date: 2025-11-22T11:00:00Z
lang: en
duration: 5min
---

When a process hangs in the terminal, reaching straight for `kill -9` is tempting—but understanding what signals actually do saves you from corrupted files and orphaned locks.

## SIGTERM (15) — Ask Politely

`kill <pid>` sends `SIGTERM` by default. A process can catch `SIGTERM`, flush buffers, close sockets, remove temporary lock files, and exit cleanly.

```c
#include <signal.h>
#include <stdio.h>
#include <stdbool.h>

static volatile sig_atomic_t running = 1;

void handle_sigterm(int sig) {
    (void)sig;
    running = 0;
}
```

Always try `SIGTERM` first and give the process a couple of seconds to wind down.

## SIGKILL (9) — Pull the Plug

`kill -9 <pid>` sends `SIGKILL`. The kernel immediately terminates the process without giving it a chance to run any signal handler or cleanup code. Use it only when a process is genuinely stuck in user space and ignoring `SIGTERM`.

## SIGHUP (1) — Hangup and Reload

Historically sent when a terminal disconnected, `SIGHUP` is widely used by daemons to reload their configuration without dropping active connections:

```bash
systemctl reload nginx
# or directly:
kill -HUP $(pidof mydaemon)
```

Knowing the difference between asking a process to exit, asking it to reload, and forcibly terminating it is one of the highest-leverage fundamentals in Linux.
