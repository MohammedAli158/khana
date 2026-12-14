# Program 1 – FTP Client using Java Sockets

**Aim:** Implement an FTP client using Java sockets.

## How it works (the explanation)

FTP uses **two channels**:

| Channel | Port | Purpose |
|---|---|---|
| Control connection | 21 | Commands (`USER`, `PASS`, `PWD`, `QUIT`) and numeric status replies |
| Data connection | negotiated | File / directory transfers |

This program only needs the **control connection**. It opens a raw TCP `Socket` to the FTP server and talks the FTP text protocol by hand:

```
Client                                   Server (port 21)
  | ---- TCP connect ------------------>  |
  | <--- 220 (vsFTPd 3.0.5)  ------------ |   welcome banner
  | ---- USER anonymous ---------------->  |
  | <--- 331 Please specify the password   |
  | ---- PASS guest@example.com -------->  |
  | <--- 230 Login successful.  --------- |
  | ---- PWD --------------------------->  |
  | <--- 257 "/" is the current directory  |
  | ---- QUIT -------------------------->  |
  | <--- 221 Goodbye.  ------------------ |
```

Key points to mention while explaining the code (`src/FTPClientSimple.java`):
- `new Socket(server, port)` – opens the TCP connection to `127.0.0.1:21`.
- `BufferedReader` reads the server's reply line by line; `PrintWriter(..., true)` sends commands (auto-flush).
- Reply codes: **220** ready, **331** need password, **230** logged in, **257** path name, **221** closing.
- try-with-resources closes the socket and streams automatically.

## Files

```
Program1_FTP_Client/
├── README.md
├── src/FTPClientSimple.java     <- the lab program (unchanged)
└── mock_ftp_server.py           <- OPTIONAL helper: fake FTP server for demos
```

## Prerequisites

- JDK 8+ (`javac -version` must work)
- An FTP server listening on `127.0.0.1:21` – **choose one**:
  - **Option A – real server (as in the lab):** `sudo apt install vsftpd -y && sudo systemctl start vsftpd`
    (the lab output shows *vsFTPd 3.0.5*; anonymous login must be enabled in `/etc/vsftpd.conf` with `anonymous_enable=YES`).
  - **Option B – mock server (zero setup):** use the included `mock_ftp_server.py` (needs Python 3).

## How to run

**Terminal 1 – start the server (Option B only; skip if vsftpd is running)**

```bash
# Linux / macOS (port 21 is privileged -> sudo)
sudo python3 mock_ftp_server.py
# Windows (run as normal user)
python mock_ftp_server.py
```

**Terminal 2 – compile and run the client**

```bash
mkdir out
javac -d out src/FTPClientSimple.java
java -cp out FTPClientSimple
```

(Windows `cmd`: same commands; or simply `cd src`, `javac FTPClientSimple.java`, `java FTPClientSimple`.)

## Expected output

```
[Connected] Server Response: 220 (vsFTPd 3.0.5)
>> USER anonymous
[Server] 331 Please specify the password.
>> PASS guest@example.com
[Server] 230 Login successful.
>> PWD
[Server] 257 "/" is the current directory
>> QUIT
[Server] 221 Goodbye.
```

(With the mock server the banner reads `220 (MockFTPd 1.0)`; everything else is identical.)

## Troubleshooting

| Problem | Fix |
|---|---|
| `FTP Client Error: Connection refused` | No server on port 21 – start vsftpd / the mock server. |
| `Permission denied` starting the mock server | Port 21 needs `sudo` on Linux/macOS. |
| `Address already in use` | An old server is still running; stop it first. |
| To connect to another machine | Change `String server = "127.0.0.1";` in the source. |
