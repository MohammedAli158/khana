"""
Tiny mock FTP server -- ONLY for demonstrating FTPClientSimple.java
when no real FTP server (e.g. vsftpd) is installed.

It speaks just enough of the FTP control protocol (port 21) to answer
the commands the client sends: USER, PASS, PWD, QUIT.

Usage:   python mock_ftp_server.py [port]      (default port: 21)
Note:    on Linux/macOS port 21 is privileged -> run with sudo.
"""
import socket, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 21

def handle(conn, addr):
    f = conn.makefile("rb")          # accept both CRLF (Windows) and LF line endings
    def send(line):
        print("  -> " + line)
        conn.sendall((line + "\r\n").encode())
    send("220 (MockFTPd 1.0)")
    for raw in f:
        cmd = raw.decode(errors="replace").strip()
        print("<- " + cmd)
        verb = cmd.split(" ")[0].upper()
        if verb == "USER": send("331 Please specify the password.")
        elif verb == "PASS": send("230 Login successful.")
        elif verb == "PWD": send('257 "/" is the current directory')
        elif verb == "QUIT": send("221 Goodbye."); break
        else: send("502 Command not implemented.")
    conn.close()

with socket.socket() as s:
    s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    s.bind(("0.0.0.0", PORT))
    s.listen(5)
    print(f"Mock FTP server listening on port {PORT} ... (Ctrl+C to stop)")
    while True:
        c, a = s.accept()
        print("Client connected:", a)
        handle(c, a)
