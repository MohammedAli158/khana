# Program 2 – Name Server (DNS Lookup) and Client using Java TCP Sockets

**Aim:** Implement a name server and its client using Java TCP sockets.

## How it works (the explanation)

A **name server** is a directory service that maps **domain names → IP addresses**.

```
 NameClient                              NameServer (port 5000)
     |  --- "google.com" ------------------>  |  look up in HashMap (dnsTable)
     |  <-- "142.250.190.46" ---------------  |  or "Host Not Found"
```

- **Server (`NameServer.java`)**
  - Holds an in-memory `HashMap` with 4 entries: `google.com`, `github.com`, `openai.com`, `localhost`.
  - `ServerSocket(5000)` + `accept()` in an infinite loop → handles **one client at a time**.
  - Reads one line (the domain), lower-cases/trims it, uses `getOrDefault(..., "Host Not Found")` and writes the reply.
- **Client (`NameClient.java`)**
  - Connects to `localhost:5000`, reads a domain from the keyboard (`Scanner`), sends it, prints the reply.

Point to stress: this is the **request–response (client–server)** model over TCP; the server is *stateless* – each connection carries a single query.

## Files

```
Program2_Name_Server_DNS/
├── README.md
└── src/
    ├── NameServer.java
    └── NameClient.java
```

## Prerequisites

JDK 8+ (`javac -version`). Port **5000** must be free.

## How to run

Compile once (from this folder):

```bash
mkdir out
javac -d out src/NameServer.java src/NameClient.java
```

**Terminal 1 – start the server** (keeps running):

```bash
java -cp out NameServer
```

**Terminal 2 – run the client** (run it again for each query):

```bash
java -cp out NameClient
```

Type a domain, e.g. `google.com`, press Enter.

## Expected output

**Terminal 1 – Name Server**
```
DNS Name Server started on port 5000. Waiting for queries...
Query received for domain: google.com
Query received for domain: foo.com
```

**Terminal 2 – Name Client**
```
Enter domain name to resolve (e.g., google.com): google.com
Resolved IP Address: 142.250.190.46
```
```
Enter domain name to resolve (e.g., google.com): foo.com
Resolved IP Address: Host Not Found
```

Good demo queries: `google.com`, `github.com`, `openai.com`, `localhost` (found) and anything else (not found).

## Stop

Press `Ctrl+C` in the server terminal.

## Troubleshooting

| Problem | Fix |
|---|---|
| `Client Connection Error: Connection refused` | Start the server first. |
| `BindException: Address already in use` | Another process uses port 5000 (or an old server is still running). |
| Client on a different machine | Change `String host = "localhost";` in `NameClient.java` to the server's IP. |
