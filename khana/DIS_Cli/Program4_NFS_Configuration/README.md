# Program 4 – NFS (Network File System) Configuration on Linux

**Aim:** Understand and configure NFS on a Linux server and client.

## How it works (the explanation)

NFS lets a **client** mount a directory that physically lives on a **server** and use it like a local folder (transparent access).

```
 NFS SERVER                                   NFS CLIENT
 /var/nfs/shared  <==== RPC over port 2049 ====>  /mnt/nfs_client
 (real files)         (rpcbind registers services)  (mount point, looks local)
```

- Uses **RPC**, on **port 2049**; `rpcbind` registers the RPC services.
- Benefits: centralized storage, user transparency, data consistency, easier backups.

What each command does:

| Step | Command | Meaning |
|---|---|---|
| Server | `apt install nfs-kernel-server` | Installs the NFS server |
| Server | `mkdir -p /var/nfs/shared` + `chown nobody:nogroup` + `chmod 777` | Creates the shared folder that anyone can write to |
| Server | line in `/etc/exports` | Declares **what** is shared and **how** |
| Server | `exportfs -a` / `systemctl restart nfs-kernel-server` | Applies the export list / restarts service |
| Server | `exportfs -v` | Shows active exports |
| Client | `apt install nfs-common` | Installs the NFS client |
| Client | `mkdir -p /mnt/nfs_client` | Creates the local mount point |
| Client | `mount <SERVER_IP>:/var/nfs/shared /mnt/nfs_client` | Attaches the remote folder |
| Client | `df -h \| grep nfs` | Verifies the mount |
| Client | `echo ... > testfile.txt` | Proves write access – file will also appear on the server |

Export options used: `rw` read-write · `sync` write to disk before replying · `no_subtree_check` skip subtree checks (more reliable) · `no_root_squash` remote root keeps root rights (convenient in a lab, **not** safe in production). The `*` means *any host* may mount it.

## Files

```
Program4_NFS_Configuration/
├── README.md
└── nfs_configuration_commands.sh   <- STEP 1 (server) + STEP 2 (client) commands
```

## Prerequisites

- Ubuntu/Debian Linux with `sudo` and internet access (for `apt`).
- **Two machines/VMs on the same network** (best for explaining), **or** a single machine acting as both server and client (use `localhost` as the server IP).

## How to run

The script has two parts. **Do not run the whole file blindly on one machine** – it is meant to be executed in two places, and `<SERVER_IP>` must be replaced.

**On the SERVER machine** – run the commands under `STEP 1`:

```bash
sudo apt update && sudo apt install nfs-kernel-server -y
sudo mkdir -p /var/nfs/shared
sudo chown nobody:nogroup /var/nfs/shared
sudo chmod 777 /var/nfs/shared
echo "/var/nfs/shared *(rw,sync,no_subtree_check,no_root_squash)" | sudo tee -a /etc/exports
sudo exportfs -a
sudo systemctl restart nfs-kernel-server
sudo exportfs -v
hostname -I          # note the server's IP address
```

**On the CLIENT machine** – run the commands under `STEP 2` (replace `<SERVER_IP>` with the IP noted above):

```bash
sudo apt update && sudo apt install nfs-common -y
sudo mkdir -p /mnt/nfs_client
sudo mount <SERVER_IP>:/var/nfs/shared /mnt/nfs_client
df -h | grep nfs
echo "Hello from NFS Client" > /mnt/nfs_client/testfile.txt
ls -la /mnt/nfs_client/
```

> Note: with `sudo`, `echo ... > file` redirection runs as the normal user; it works here only because the folder is `chmod 777`.

**Single-machine demo:** do STEP 1, then STEP 2 with `localhost` instead of `<SERVER_IP>`.

**Proof it works:** on the **server** run `cat /var/nfs/shared/testfile.txt` → shows `Hello from NFS Client`.

## Expected output

Server:
```
$ sudo exportfs -v
/var/nfs/shared
        <world>(sync,wdelay,hide,no_subtree_check,sec=sys,rw,secure,no_root_squash,no_all_squash)
```

Client:
```
$ df -h | grep nfs
<SERVER_IP>:/var/nfs/shared   ...   /mnt/nfs_client
$ ls -la /mnt/nfs_client/
... testfile.txt
```

## Clean up (optional)

```bash
sudo umount /mnt/nfs_client                                   # client
sudo sed -i '\#/var/nfs/shared#d' /etc/exports && sudo exportfs -ra   # server
```

## Troubleshooting

| Problem | Fix |
|---|---|
| `mount.nfs: access denied by server` | Export line missing – check `/etc/exports`, run `sudo exportfs -ra`. |
| `Connection timed out` | Wrong IP, or firewall blocks port 2049 (`sudo ufw allow 2049`). |
| `mount: bad option; need /sbin/mount.nfs` | `nfs-common` not installed on the client. |
| Running the script twice | The export line gets appended twice to `/etc/exports`; harmless but remove the duplicate. |
