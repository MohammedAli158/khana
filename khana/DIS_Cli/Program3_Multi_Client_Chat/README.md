# Program 3 – Multi-Client Chat Server using Java Sockets and Threads

**Aim:** Implement a multi-client group chat server using Java sockets and threads.

## How it works (the explanation)

```
 Alice (ChatClient) ─┐                      ┌─> Alice
                     ├──> ChatServer :8080 ─┼─> Bob      (broadcast to everyone)
 Bob   (ChatClient) ─┘    one thread per     └─> ...
                          client
```

**Server (`ChatServer.java`)**
- `ServerSocket(8080)`; the main thread only does `accept()` in a loop.
- For every new connection it starts a **new `Thread(ClientHandler)`** → many clients can chat at the same time (concurrency).
- All clients' output streams are kept in a shared `Set<PrintWriter>` created with `Collections.synchronizedSet(...)` so several threads can add/remove safely.
- Each handler reads lines from its client and **broadcasts** every line to **all** writers (inside a `synchronized` block). When a client disconnects, its writer is removed in `finally`.

**Client (`ChatClient.java`)**
- Main thread: reads the nickname, then reads what you type and sends `[nickname]: text`.
- A **second listener thread** continuously reads from the server and prints incoming messages – this is why you can receive messages while you are typing (asynchronous display).

Points to stress: *thread-per-client model*, *shared state needs synchronization*, *broadcast*, *separate receive thread in the client*.

## Files

```
Program3_Multi_Client_Chat/
├── README.md
└── src/
    ├── ChatServer.java
    └── ChatClient.java
```

## Prerequisites

JDK 8+. Port **8080** must be free. You need **3 terminals** (1 server + 2 clients) to show the group chat.

## How to run

Compile once:

```bash
mkdir out
javac -d out src/ChatServer.java src/ChatClient.java
```

**Terminal 1 – Server**
```bash
java -cp out ChatServer
```

**Terminal 2 – Client (Alice)**
```bash
java -cp out ChatClient
```
Enter nickname `Alice`, then type messages.

**Terminal 3 – Client (Bob)**
```bash
java -cp out ChatClient
```
Enter nickname `Bob`, then type messages.

Demo script: Alice types `hi bob` → appears on **both** Alice's and Bob's screen; Bob replies → appears on both.

## Expected output

**Terminal 1 – Server**
```
Multi-Client Chat Server is active on port 8080...
New client connected: /127.0.0.1:52222
New client connected: /127.0.0.1:52226
Broadcast: [Alice]: hi bob
Broadcast: [Bob]: hello alice
```

**Terminal 2 – Alice**
```
Enter your nickname: Alice
Joined chat! Type messages below:
You: hi bob

>> [Alice]: hi bob
You:
>> [Bob]: hello alice
You:
```

**Terminal 3 – Bob**
```
Enter your nickname: Bob
Joined chat! Type messages below:
You:
>> [Alice]: hi bob      (only if Bob had already joined when Alice sent it)
>> [Bob]: hello alice
You:
```

Notes: a client only sees messages sent **after** it joined (the server does not store history). The sender also sees their own message – because the server broadcasts to *all* clients including the sender.

## Stop

`Ctrl+C` in each terminal. When a client quits, the server prints `Client disconnected: ...`.

## Troubleshooting

| Problem | Fix |
|---|---|
| `Connection refused` in client | Start `ChatServer` first. |
| `BindException: Address already in use` | Port 8080 is taken (or an old server is still running). |
| Clients on other computers | Replace `"localhost"` in `ChatClient.java` with the server's IP address. |
