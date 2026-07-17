---
title: Essential Linux Commands
description: A collection of essential Linux commands I use daily for file management, process control, and system monitoring.
date: 2026-07-16
tags:
  - linux
  - terminal
  - productivity
category: Linux
readingTime: 6
---

# Essential Linux Commands

Every developer should be comfortable with the terminal. Here are the commands I find myself using daily.

## File Management

### ls — List Directory Contents

```bash
ls -la          # List all files with details
ls -lh          # Human-readable sizes
ls -t           # Sort by modification time
```

### find — Search for Files

```bash
find . -name "*.js"                    # Find all JS files
find . -type d -name "node_modules"    # Find all node_modules dirs
find . -size +10M                      # Files larger than 10MB
```

### grep — Search Inside Files

```bash
grep -r "error" .                     # Recursive search
grep -rn "TODO" src/                  # With line numbers
grep -rl "useEffect" src/             # Just file names
```

## Process Management

### ps — Process Status

```bash
ps aux          # All running processes
ps aux --sort=-%mem   # Sort by memory usage
```

### top / htop

```bash
top             # Real-time process viewer
htop            # Nicer interface (install separately)
```

### kill — Terminate Processes

```bash
kill -9 PID     # Force kill
kill -15 PID    # Graceful termination
pkill -f name   # Kill by process name
```

## Disk Usage

### df — Disk Free

```bash
df -h           # Human-readable disk usage
df -h /         # Specific mount point
```

### du — Disk Usage

```bash
du -sh *        # Size of each item in current dir
du -h --max-depth=1   # One level deep
```

> **Tip**: Combine with `sort -rh` to find the largest directories:
> `du -h --max-depth=1 | sort -rh`

## Networking

```bash
curl -I https://example.com   # HTTP headers only
curl -v https://example.com   # Verbose output
ping -c 4 example.com         # Ping with count
ss -tuln                      # Listening ports
```

## Why This Matters

Knowing these commands saves hours every week. Instead of clicking through a GUI, you can script complex operations, chain commands with pipes, and automate repetitive tasks — all from the terminal.

The initial learning curve is steep, but the return on investment is enormous.
