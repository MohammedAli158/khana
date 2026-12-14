# Distributed Systems Lab (CSE556) – Programs

One folder per program. Each folder has a `README.md` (aim, how it works, how to run, expected output, troubleshooting) and the source code in `src/`.

| # | Folder | Topic | Needs | Terminals |
|---|---|---|---|---|
| 1 | `Program1_FTP_Client` | FTP client with raw TCP sockets | JDK + FTP server (vsftpd, or the included mock) | 2 |
| 2 | `Program2_Name_Server_DNS` | Name server (DNS lookup) + client | JDK | 2 |
| 3 | `Program3_Multi_Client_Chat` | Multi-threaded group chat | JDK | 3 |
| 4 | `Program4_NFS_Configuration` | NFS server + client setup | Ubuntu + sudo (2 machines or 1) | 1–2 |
| 5 | `Program5_RPC_Java_RMI` | Hello/Date service with Java RMI | JDK | 2 |
| 6 | `Program6_Hadoop_WordCount` | Word count with Hadoop MapReduce | JDK + Hadoop 3.x | 1 |
| 7 | `Program7_Three_Tier_Architecture` | 3-tier student management app | JDK | 1 |

## Quick start (any Java program: 1, 2, 3, 5, 7)

```bash
cd ProgramN_xxx
mkdir out
javac -d out src/*.java
java -cp out <MainClass>        # main class names are in each README
```

Check your tools first: `java -version` and `javac -version` (JDK 8 or later; the JRE alone is not enough).

## Suggested order for explaining

1 → 2 → 3 (socket programming, simple → concurrent) → 5 (RPC/RMI) → 7 (layered architecture) → 4 (distributed file system) → 6 (distributed data processing).

## Verification status

- Programs 1, 2, 3, 5 and 7 were compiled and run, and their output matches the lab record. Program 1 was tested against the included mock FTP server.
- Program 6 needs Hadoop, which was not available when this folder was built. I recounted the sample input separately, and it gives the same totals as the lab record: 211 bytes, 32 map output records and 22 reduce groups.
- Program 4 needs a real Ubuntu machine with root, so its commands were not run.
