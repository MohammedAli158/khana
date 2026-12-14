# Program 5 – Hello World and Date Services using RPC / Java RMI

**Aim:** Implement Hello World and Date services using Remote Procedure Call (Java RMI).

## How it works (the explanation)

RMI lets an object in one JVM call methods of an object in **another JVM** as if it were local.

```
 RMIClient                 RMI Registry (port 1099)               RMIServer
    | -- lookup("RemoteDateTimeService") --> |                         |
    | <-- stub (proxy object) -------------- |  <-- rebind(name, obj) -|
    |                                                                  |
    | -- stub.sayHello("Engineering Student") ---(network)--> real sayHello()
    | <-- "Hello, Engineering Student! ..." ---------------------------|
```

The three files = the three RMI roles:

1. **`RemoteService.java` – remote interface.** Extends `Remote`; every method `throws RemoteException`. This is the *contract* both sides share: `sayHello(String)` and `getServerDate()`.
2. **`RMIServer.java` – implementation + server.** Extends `UnicastRemoteObject` (exports the object so it can receive calls). `main` creates the registry on port **1099** (`LocateRegistry.createRegistry`) and publishes the object under the name **`RemoteDateTimeService`** (`rebind`).
3. **`RMIClient.java` – client.** Gets the registry (`getRegistry("localhost",1099)`), `lookup`s the name, receives a **stub**, then calls the methods. The stub marshals the arguments, sends them over the network, and unmarshals the result.

Points to stress: *stub (client side) / skeleton-dispatcher (server side)*, *registry = naming service*, *`Date` is returned because it is `Serializable`*, *the call looks local but is remote (RPC transparency)*.

## Files

```
Program5_RPC_Java_RMI/
├── README.md
└── src/
    ├── RemoteService.java
    ├── RMIServer.java
    └── RMIClient.java
```

## Prerequisites

JDK 8+ (modern JDKs need no `rmic`; stubs are generated dynamically). Port **1099** free.

## How to run

Compile **all three files together** (from this folder):

```bash
mkdir out
javac -d out src/*.java
```
(Windows `cmd`: `javac -d out src\RemoteService.java src\RMIServer.java src\RMIClient.java`)

**Terminal 1 – Server** (keeps running):
```bash
java -cp out RMIServer
```

**Terminal 2 – Client:**
```bash
java -cp out RMIClient
```

## Expected output

**Terminal 1 – RMI Server**
```
>> RMI Service successfully published on port 1099.
```

**Terminal 2 – RMI Client**
```
[RPC Response] Greeting: Hello, Engineering Student! Welcome to Java RPC/RMI Service.
[RPC Response] Current Server Time: Mon Dec 14 21:32:29 IST 2026      <- your current date/time
```

The date shown is the **server's** clock, and changes every run.

## Stop

`Ctrl+C` in the server terminal (the server stays alive because the exported object keeps a non-daemon thread running).

## Troubleshooting

| Problem | Fix |
|---|---|
| `Client RPC Error: Connection refused to host...` | Start `RMIServer` first. |
| `Server Error: Port already in use` | Old server still running on 1099 – stop it. |
| `NotBoundException` | Name in `lookup` must equal the name in `rebind` (`RemoteDateTimeService`). |
| Client on another machine | Use the server's IP in `getRegistry(...)`; on the server run with `java -Djava.rmi.server.hostname=<SERVER_IP> -cp out RMIServer`. |
