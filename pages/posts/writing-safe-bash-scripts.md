---
title: Practical Habits for Writing Safer Bash Scripts
date: 2025-03-14T10:00:00Z
lang: en
duration: 4min
---

Small automation scripts have a habit of growing into critical tools. A few defensive habits in Bash prevent silent failures and nasty surprises with spaces or empty variables.

## Start with Strict Mode

Putting `set -euo pipefail` at the top of a script catches three common classes of bugs immediately:

```bash
#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'
```

- `-e`: Exit immediately if a command returns a non-zero status.
- `-u`: Treat unset variables as errors instead of expanding to an empty string.
- `-o pipefail`: Ensure a pipeline fails if *any* command in it fails, not just the last one.

## Always Quote Variables

Unquoted variables undergo word splitting and glob expansion. Quoting `"$var"` prevents a filename with a space from turning into two separate arguments—or worse, matching unintended files.

```bash
# Risky
rm -rf $BUILD_DIR/*

# Safer
rm -rf "${BUILD_DIR:?}/"*
```

Using `${VAR:?}` guarantees the script aborts with a clear message if `BUILD_DIR` is empty or unset.

## Run ShellCheck

Install `shellcheck` (`pacman -S shellcheck`) and run it on every script you write. It catches subtle quoting, subshell, and POSIX compatibility issues before you ever hit them in production.
