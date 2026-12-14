# --- STEP 1: NFS SERVER SETUP ---
# Install NFS Kernel Server package
sudo apt update && sudo apt install nfs-kernel-server -y

# Create shared directory and set permissions
sudo mkdir -p /var/nfs/shared
sudo chown nobody:nogroup /var/nfs/shared
sudo chmod 777 /var/nfs/shared

# Configure exports (/etc/exports)
# Add the following line:
echo "/var/nfs/shared *(rw,sync,no_subtree_check,no_root_squash)" | sudo tee -a /etc/exports

# Export the directory and restart service
sudo exportfs -a
sudo systemctl restart nfs-kernel-server

# Verify exports
sudo exportfs -v


# --- STEP 2: NFS CLIENT SETUP ---
# Install NFS Client package
sudo apt update && sudo apt install nfs-common -y

# Create local mount point
sudo mkdir -p /mnt/nfs_client

# Mount the remote NFS folder (Replace <SERVER_IP> with actual host IP)
sudo mount <SERVER_IP>:/var/nfs/shared /mnt/nfs_client

# Verify active mount
df -h | grep nfs

# Test file creation
echo "Hello from NFS Client" > /mnt/nfs_client/testfile.txt
ls -la /mnt/nfs_client/
