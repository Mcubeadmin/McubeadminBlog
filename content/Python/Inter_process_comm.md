---
title: Inter Process Communication (IPC)
description: How to connect programs running in different envs?
date: 2026-07-16
tags:
  - IPC
  - Conda env
  - Process communication
category: System Design
readingTime: 6
---
# 

#### The 3 levels of Process communication

```plain
[Level 1: Shared Memory]    --> Look at the same RAM space (Fastest)
[Level 2: Pipes & Sockets]  --> Copy data through Kernel RAM (Fast & Secure)
[Level 3: Network / RPC]    --> Serialize data over Network Stacks (Most Flexible)
```

## Non - Network Stacks

#### **Named Pipes (FIFOs)**: Have a file path (like /tmp/tts_pipe). Because they have a name, completely unrelated processes running in different environments or terminals can find each other and talk.

Python script showing the setup of named pipe:
```py3
PIPE_PATH = "/tmp/tts_pipe"
def setup_named_pipe(pipe_path):
    """Creates the named pipe if it doesn't exist."""
    if os.path.exists(pipe_path):
        # If it exists but isn't a pipe, remove it
        if not os.path.pman.is_fifo(pipe_path) if hasattr(os, "pman") else True:
            try:
                os.remove(pipe_path)
                os.mkfifo(pipe_path)
            except:
                pass
    else:
        os.mkfifo(pipe_path)
    print(f"Listening for text on named pipe: {pipe_path}")
```

#### **Anonymous pipes**: Have no name on the filesystem. They can only exist between a parent process and its child processes (they must share the same ancestry). They vanish the moment the command finishes.

Whenever you use the vertical bar | symbol in a terminal, you are using an anonymous pipe.
For example:

```bash
cat names.txt | grep "Alice"
```

Here, the OS creates a temporary, unnamed memory pipe. It connects the standard output (stdout) of `cat` directly to the standard input (stdin) of `grep`.


#### **Unix Domain Socket (UDS)**: Like a Named Pipe, a Unix Socket looks like a file on your disk (e.g., `/var/run/docker.sock`) but operates entirely in RAM.

- Pipes are strictly one-way (one writes, one reads). Unix Sockets are two-way (bidirectional). They allow for complex, simultaneous back-and-forth conversations, mimicking network TCP/IP sockets but without the network overhead.

- When to use: Databases (like PostgreSQL or Redis) talking to a local backend app.

#### **Shared Memory**: The OS allocates a chunk of RAM that multiple processes can look at and modify simultaneously.

- Pipes copy data from one process's memory space to another. Shared memory allows both processes to look at the exact same memory space. It is the absolute fastest IPC method possible.

- When to use: High-performance video processing or machine learning where copying gigabytes of data between processes would slow things down.

#### **Signals**: Extremely lightweight messages sent by the OS to a process (like hitting Ctrl+C sends a SIGINT signal to stop a script).

### Advantages
#### *No Disk Bottlenecks*
- Even the fastest NVMe SSDs are thousands of times slower than system RAM, and they require interaction with complex file allocation tables, journaling systems, and physical hardware controllers. FIFOs bypass all of this. Moving data from Process A to Process B via a FIFO happens at the speed of pure memory copying.

#### *Zero "Polling" Overhead*
- If you used a normal file to pass text to your TTS engine, your script would have to run a while True loop that constantly checks if os.path.exists('text.txt') or monitors the file size. This is called polling, and it burns massive amounts of CPU cycles doing absolutely nothing.

- With a FIFO, the OS handles the synchronization. The reader process completely pauses ("blocks") and uses 0% CPU until data arrives in the memory buffer.

#### *No Cleanup Required*
- With normal files, if you send 1,000 sentences a day, you have to constantly manage deleting old files or overwriting them, which requires more disk operations. A FIFO cleans itself automatically the millisecond the reader consumes the data.

## Network Protocols
This includes running the script in server mode and using http protocol to talk back and forth between processess. But there also exists methods which are designed just for multi-process communication such as

- #### **gRPC (Google Remote Procedure Call)**: Instead of sending heavy JSON text over HTTP (like FastAPI does), gRPC converts data into highly compressed binary data (Protocol Buffers) and streams it continuously over HTTP/2. It is incredibly popular for connecting microservices because it behaves with the speed of a local connection but can run across different servers.

- #### **D-Bus**: If you are on Linux or macOS, your operating system uses a system called D-Bus constantly. It is a "message bus" protocol that allows background system services to broadcast events (like "Hey, a USB drive was just plugged in!" or "The battery is at 10%") to any desktop application listening for it.


# Which one do you choose
When you are architecting a system and trying to decide how your scripts should talk to each other, you can use this quick rule of thumb:
- ***Are the processes on different computers?*** --> Use Network Protocols (FastAPI/HTTP, gRPC, or WebSockets).
- ***Are they on the same computer, and do they need to talk back and forth complexly?*** --> Use Unix Domain Sockets or gRPC over localhost.
- ***Are they on the same computer, and data only flows one way?*** --> Use Named Pipes (FIFO).
- ***Are they processing massive, gigabyte-sized AI models, videos, or audio streams where copying data would destroy performance?*** --> Use Shared Memory.



