# WSL Ubuntu Setup Guide

Complete setup instructions for Docker Desktop with WSL Ubuntu integration and self-hosted GitHub Actions runner.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Docker Desktop Setup](#docker-desktop-setup)
3. [WSL Ubuntu Configuration](#wsl-ubuntu-configuration)
4. [Git Setup](#git-setup)
5. [GitHub SSH Keys](#github-ssh-keys)
6. [Self-Hosted Runner Setup](#self-hosted-runner-setup)
7. [Verification](#verification)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Windows Requirements
- Windows 10 (version 2004 or higher) or Windows 11
- Hyper-V or WSL 2 capable processor
- Administrator access

### Download Links
- [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop)
- [Git for Windows](https://git-scm.com/download/win)
- [Ubuntu from Microsoft Store](ms-windows-store://pdp/?ProductId=9MZOKJB810QY) (or via `wsl --install`)

---

## Docker Desktop Setup

### Step 1: Install Docker Desktop
1. Download Docker Desktop installer from [docker.com](https://www.docker.com/products/docker-desktop)
2. Run the installer as Administrator
3. Follow the installation wizard
4. **Check "Use WSL 2 instead of Hyper-V"** (if prompted)
5. Restart your computer when prompted

### Step 2: Enable WSL Integration
1. Open **Docker Desktop**
2. Navigate to **Settings → Resources → WSL Integration**
3. Check **Enable WSL 2 integration**
4. Select **Ubuntu** from the list
5. Click **Apply & Restart**

### Step 3: Verify Installation
Open PowerShell and run:
```powershell
docker ps
docker --version
docker-compose --version
```

Expected output:
```
CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES
(empty list is ok)
Docker version 24.0.0, build ...
Docker Compose version 2.20.0, build ...
```

---

## WSL Ubuntu Configuration

### Step 1: Install WSL with Ubuntu
Open PowerShell as Administrator and run:
```powershell
wsl --install -d Ubuntu
```

Or if already installed, verify:
```powershell
wsl --list --verbose
```

### Step 2: Set as Default
```powershell
wsl --set-default Ubuntu
```

### Step 3: Launch WSL Terminal
Press **Win + X** → **Terminal (Admin)** and enter:
```bash
wsl
```

Or use Windows Terminal:
1. Open **Microsoft Store**
2. Search **Windows Terminal**
3. Install and launch
4. Select **Ubuntu** from dropdown

### Step 4: Update System Packages
Inside WSL Ubuntu terminal:
```bash
sudo apt update
sudo apt upgrade -y
```

### Step 5: Install Essential Tools
```bash
sudo apt install -y \
  curl \
  wget \
  git \
  htop \
  nano \
  zip \
  unzip \
  net-tools
```

### Step 6: Install Node.js (Optional, for local development)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

Verify:
```bash
node --version
npm --version
```

### Step 7: Create Development Directory
```bash
mkdir -p ~/projects
cd ~/projects
```

---

## Git Setup

### Inside WSL Ubuntu

#### Step 1: Install Git
```bash
sudo apt install -y git
git --version
```

#### Step 2: Configure Git
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global core.autocrlf input
git config --global core.safecrlf warn
```

Verify configuration:
```bash
git config --global --list
```

#### Step 3: Clone Repositories
Navigate to your project directory:
```bash
cd ~/projects

# Clone with submodules
git clone --recurse-submodules https://github.com/yourusername/mern-devops-infra.git
cd mern-devops-infra

# Update submodules if already cloned
git submodule update --remote
```

---

## GitHub SSH Keys

### Why SSH?
- No password prompts
- More secure than HTTPS
- Required for CI/CD automation

### Step 1: Generate SSH Key (Inside WSL)
```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

Press **Enter** to accept default location: `~/.ssh/id_ed25519`

When prompted for passphrase:
- Press **Enter** for no passphrase (easier for automation)
- OR enter a secure passphrase (you'll need to type it often)

### Step 2: Add SSH Key to SSH Agent
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### Step 3: Copy Public Key
```bash
cat ~/.ssh/id_ed25519.pub
```

Copy the entire output (starts with `ssh-ed25519`)

### Step 4: Add to GitHub
1. Go to [github.com/settings/keys](https://github.com/settings/keys)
2. Click **New SSH key**
3. Set **Title**: "WSL Ubuntu Development"
4. Set **Key type**: Authentication Key
5. Paste your public key
6. Click **Add SSH key**

### Step 5: Test Connection
```bash
ssh -T git@github.com
```

Expected output:
```
Hi yourusername! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## Self-Hosted Runner Setup

### Why Self-Hosted Runner?
- Run CI/CD workflows on your local machine
- Persistent deployments (services stay running)
- Control over resources and environment

### Step 1: Create a GitHub Personal Access Token
1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **Generate new token (classic)**
3. Set scopes:
   - `repo` (full control)
   - `admin:repo_hook` (webhooks)
   - `admin:org_hook` (organization webhooks)
4. Generate and copy the token (save it securely!)

### Step 2: Download Runner (Inside WSL)
```bash
mkdir -p ~/github-runner
cd ~/github-runner

# Download latest runner
curl -o actions-runner-linux-x64.tar.gz -L https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-linux-x64-2.311.0.tar.gz

# Extract
tar xzf ./actions-runner-linux-x64.tar.gz
```

### Step 3: Configure Runner
```bash
./config.sh --url https://github.com/yourusername/mern-devops-infra --token YOUR_TOKEN
```

When prompted:
- **Runner name**: `wsl-runner-1`
- **Runner group**: Press Enter (default)
- **Executor group**: Press Enter (default)
- **Work folder**: Press Enter (default `_work`)
- **Replace existing runner?**: Press Enter (default No)
- **Enable ephemeral mode?**: Press Enter (default No)

### Step 4: Install as Service (Optional but Recommended)
```bash
sudo ./svc.sh install

# Start service
sudo ./svc.sh start

# Check status
sudo ./svc.sh status
```

### Step 5: Verify Runner is Online
1. Go to your repository on GitHub
2. Settings → Actions → Runners
3. Your runner should appear as "idle" in green

### Step 6: Configure Runner to Start on Boot (WSL)
Create startup script:
```bash
cat > ~/.local/bin/start-github-runner.sh << 'EOF'
#!/bin/bash
cd ~/github-runner
sudo ./svc.sh start
EOF

chmod +x ~/.local/bin/start-github-runner.sh
```

Add to WSL startup:
```bash
echo '@wsl.localhost /home/$USER/.local/bin/start-github-runner.sh' | sudo tee /etc/wsl.conf
```

---

## Verification

### Test Everything Works

#### 1. Docker
```bash
docker ps
docker run hello-world
```

#### 2. Git
```bash
git --version
git config --global user.name
```

#### 3. GitHub SSH
```bash
ssh -T git@github.com
```

#### 4. GitHub Runner
```bash
~/github-runner/run.sh
```

Should show: `Listening for Jobs`

#### 5. Docker Compose (from project directory)
```bash
cd ~/projects/mern-devops-infra
docker-compose -f docker-compose.dev.yml config
```

#### 6. Start Services
```bash
make dev-up
```

#### 7. Check Services
```bash
docker ps
```

Should list: nginx, frontend, backend, postgres, prometheus, grafana

---

## Troubleshooting

### Docker Not Available in WSL
**Problem**: `docker: command not found`

**Solution**:
```bash
# Ensure WSL integration is enabled
docker context ls
# Output should show wsl context

# Or manually set:
export DOCKER_HOST=unix:///var/run/docker.sock
```

### Permission Denied Errors
**Problem**: `docker: permission denied while trying to connect to the Docker daemon`

**Solution**:
```bash
sudo usermod -aG docker $USER
newgrp docker
```

Then logout and login to WSL

### SSH Key Not Working
**Problem**: `Permission denied (publickey)`

**Solution**:
```bash
# Check SSH key permissions
ls -la ~/.ssh/
# Should be: -rw------- (600) for id_ed25519

# Fix permissions
chmod 600 ~/.ssh/id_ed25519
chmod 644 ~/.ssh/id_ed25519.pub

# Check ssh-agent
ssh-add -l
# Should list your key
```

### Runner Not Connecting
**Problem**: Runner appears offline in GitHub

**Solution**:
```bash
# Check runner status
~/github-runner/./run.sh

# View logs
tail -f ~/github-runner/_diag/Runner_*.log

# Reconfigure if needed
cd ~/github-runner
./config.sh --url https://github.com/yourusername/mern-devops-infra --token NEW_TOKEN
```

### Port Conflicts
**Problem**: `bind: address already in use`

**Solution**:
```bash
# Find process on port
lsof -i :8080

# Kill process
kill -9 <PID>

# Or change port in docker-compose.dev.yml
```

### WSL Network Issues
**Problem**: Cannot access Windows localhost from WSL

**Solution**:
```bash
# Get Windows IP
cat /etc/resolv.conf | grep nameserver
# Output: nameserver 172.xx.xx.xx (this is your Windows IP)

# Or use WSL hostname
curl http://$(hostname -I | awk '{print $1}'):8080
```

---

## Useful WSL Commands

```bash
# From PowerShell
wsl --list --verbose              # List WSL distributions
wsl --shutdown                    # Shutdown WSL
wsl --distribution Ubuntu         # Run specific distro
wsl -d Ubuntu -e docker ps        # Run command in WSL

# Inside WSL
wslpath "C:\path\to\file"         # Convert Windows path
wslvar USERPROFILE                # Access Windows environment variables
```

## VSCode Integration

### Open Project in WSL VSCode
```bash
# Install VSCode Remote extension
# Then in VSCode:
# Click Remote icon (bottom left) → Connect to WSL

# Or from WSL terminal:
code .
```

---

## Performance Tips

1. **Use WSL 2 directory**: Keep projects in `/home/user`, not `/mnt/c/`
   - WSL 2 directory is much faster

2. **Increase WSL Resources**:
   - Create `%USERPROFILE%\.wslconfig`
   ```ini
   [wsl2]
   memory=4GB
   processors=4
   swap=2GB
   ```

3. **Exclude large directories from Windows Defender**:
   - Settings → Virus & threat protection
   - Exclusions → Add `%USERPROFILE%\.wsl\`

---

## Next Steps

1. ✅ Test `make dev-up`
2. ✅ Access services (frontend:8436, backend:6833, nginx:8080)
3. ✅ Check GitHub runner status
4. ✅ Push changes and watch CI/CD workflows run

---

**Last Updated**: January 2024  
**Tested On**: Windows 11 + WSL 2 Ubuntu 22.04 + Docker Desktop 24.0
