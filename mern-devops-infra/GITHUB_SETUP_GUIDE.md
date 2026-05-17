# GitHub Repository Configuration Guide

Complete setup for three MERN DevOps repositories with security, protection rules, and automation.

## 📋 Table of Contents
1. [Repository Creation](#repository-creation)
2. [Branch Protection](#branch-protection)
3. [Submodule Configuration](#submodule-configuration)
4. [Secrets Management](#secrets-management)
5. [Collaborator Settings](#collaborator-settings)
6. [Webhook Configuration](#webhook-configuration)
7. [GitHub Actions Setup](#github-actions-setup)
8. [Status Checks](#status-checks)

---

## 📦 Repository Creation

### Step 1: Create Three Repositories

Go to [github.com/new](https://github.com/new) and create:

#### Repository 1: `mern-devops-infra`
```
Repository name: mern-devops-infra
Description: Infrastructure & DevOps configuration for MERN stack
Visibility: Public
Initialize with README: Yes
.gitignore: None (customize later)
License: MIT
```

#### Repository 2: `mern-devops-frontend`
```
Repository name: mern-devops-frontend
Description: React 18 + Vite frontend for MERN DevOps
Visibility: Public
Initialize with README: Yes
.gitignore: Node
License: MIT
```

#### Repository 3: `mern-devops-backend`
```
Repository name: mern-devops-backend
Description: Express.js + PostgreSQL backend for MERN DevOps
Visibility: Public
Initialize with README: Yes
.gitignore: Node
License: MIT
```

---

## 🛡️ Branch Protection

### Step 1: Enable Branch Protection on `main`

For **each repository**:

1. Go to **Settings → Branches**
2. Click **Add rule**
3. Configure:

```
Branch name pattern: main

Require pull request reviews before merging
  ☑ Require pull request reviews
    Required number of approving reviews: 2
    ☑ Dismiss stale pull request approvals when new commits are pushed
    ☑ Require review from Code Owners

Require status checks to pass before merging
  ☑ Require branches to be up to date before merging
  ☑ Require status checks to pass
    Status checks:
      • Frontend: test, build (if frontend repo)
      • Backend: test, build (if backend repo)
      • Infra: validate (if infra repo)

Require code reviews and status checks to pass
  ☑ Include administrators (optional, for testing)
  ☑ Restrict who can push to matching branches (optional)

Require signed commits
  ☑ Require signed commits (optional but recommended)

Require conversation resolution before merging
  ☑ Require all conversations on code to be resolved

Rules applied to everyone (including administrators)
  ☑ Allow force pushes (disabled by default - keep disabled)
  ☑ Allow deletions (disabled by default - keep disabled)
```

### Step 2: Create Code Owners File

Create `.github/CODEOWNERS`:

```
# Global owners
* @yourusername

# Frontend
/frontend/ @yourusername @frontend-team-member

# Backend
/backend/ @yourusername @backend-team-member

# Infrastructure
/monitoring/ @yourusername @devops-team-member
/nginx/ @yourusername @devops-team-member
/scripts/ @yourusername @devops-team-member
```

### Step 3: Enforce on `staging` and `dev`

Repeat branch protection for `staging` and `dev` but with relaxed requirements:

```
Branch name pattern: staging

Require pull request reviews before merging
  ☑ Require pull request reviews
    Required number of approving reviews: 1

Require status checks to pass before merging
  ☑ Require branches to be up to date
  ☑ Status checks must pass
```

For `dev` branch, allow direct pushes but require PR for others:

```
Branch name pattern: dev

Require pull request reviews before merging
  ☑ Require pull request reviews
    Required number of approving reviews: 1
    ☑ Require review from Code Owners

(All other checks optional for development flexibility)
```

---

## 📌 Submodule Configuration

### Step 1: Setup Submodules in mern-devops-infra

Inside the `mern-devops-infra` directory:

```bash
# Add frontend as submodule
git submodule add https://github.com/yourusername/mern-devops-frontend.git frontend

# Add backend as submodule
git submodule add https://github.com/yourusername/mern-devops-backend.git backend

# Commit
git add .gitmodules frontend/ backend/
git commit -m "feat: Add frontend and backend as git submodules"
git push origin main
```

### Step 2: Create `.gitmodules`

File contents (auto-generated):

```ini
[submodule "frontend"]
    path = frontend
    url = https://github.com/yourusername/mern-devops-frontend.git

[submodule "backend"]
    path = backend
    url = https://github.com/yourusername/mern-devops-backend.git
```

### Step 3: Update Submodules

Users should run:

```bash
# When cloning
git clone --recurse-submodules https://github.com/yourusername/mern-devops-infra.git

# To update after pull
git submodule update --remote

# To update to latest from submodule repos
cd frontend && git pull origin dev && cd ..
cd backend && git pull origin dev && cd ..
git add frontend/ backend/
git commit -m "chore: Update submodules"
git push
```

---

## 🔐 Secrets Management

### Step 1: Add GitHub Secrets

For **each repository**, go to **Settings → Secrets and variables → Actions** and add:

#### Secrets (mern-devops-infra)

```
DOCKER_REGISTRY_USERNAME = dockerhub-username
DOCKER_REGISTRY_PASSWORD = dockerhub-personal-access-token
GITHUB_TOKEN = auto-provided
```

#### Secrets (mern-devops-frontend)

```
DOCKER_REGISTRY_USERNAME = dockerhub-username
DOCKER_REGISTRY_PASSWORD = dockerhub-personal-access-token
GITHUB_TOKEN = auto-provided
```

#### Secrets (mern-devops-backend)

```
DOCKER_REGISTRY_USERNAME = dockerhub-username
DOCKER_REGISTRY_PASSWORD = dockerhub-personal-access-token
GITHUB_TOKEN = auto-provided
DATABASE_TEST_URL = postgresql://testuser:testpass@localhost:5432/mern_test
```

### Step 2: Use Secrets in Workflows

Example in `.github/workflows/backend.yml`:

```yaml
- name: Push to Docker Registry
  env:
    REGISTRY_USER: ${{ secrets.DOCKER_REGISTRY_USERNAME }}
    REGISTRY_PASS: ${{ secrets.DOCKER_REGISTRY_PASSWORD }}
  run: |
    echo $REGISTRY_PASS | docker login -u $REGISTRY_USER --password-stdin
    docker push yourusername/mern-backend:${{ github.sha }}
```

### Step 3: Never Commit Secrets

Add to `.gitignore`:

```
# Environment files (NEVER commit these)
.env
.env.local
.env.*.local
.env.prod

# GitHub workflows (if with secrets)
!.github/workflows/

# Sensitive files
*.key
*.pem
private/*
```

---

## 👥 Collaborator Settings

### Step 1: Add Team Members

For **each repository**:

1. Go to **Settings → Collaborators and teams**
2. Click **Add people**
3. Add with roles:

```
Frontend Developers:
  • @frontend-dev-1 (Maintain)
  • @frontend-dev-2 (Develop)

Backend Developers:
  • @backend-dev-1 (Maintain)
  • @backend-dev-2 (Develop)

DevOps Engineers:
  • @devops-engineer-1 (Admin)
  • @devops-engineer-2 (Maintain)
```

### Step 2: Create Teams (Organization required)

If using organization:

1. Go to [github.com/orgs/your-org/teams](https://github.com/orgs/your-org/teams)
2. Create teams:
   - `frontend-team`
   - `backend-team`
   - `devops-team`
3. Add repositories and members to teams

### Step 3: Configure Team Permissions

```
Frontend Team:
  • Repositories: mern-devops-infra (triage), mern-devops-frontend (maintain)

Backend Team:
  • Repositories: mern-devops-infra (triage), mern-devops-backend (maintain)

DevOps Team:
  • Repositories: mern-devops-infra (admin), all others (maintain)
```

---

## 🪝 Webhook Configuration

### Step 1: Add Webhooks

For **mern-devops-infra**, go to **Settings → Webhooks** and add:

#### Discord Notifications (Optional)

```
Payload URL: https://discordapp.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_TOKEN
Content type: application/json
Events: Push, Pull requests, Discussions, Status, Deployment
Active: ✓
```

#### Slack Notifications (Optional)

```
Payload URL: https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK
Content type: application/json
Events: Push, Pull requests
Active: ✓
```

### Step 2: Deployment Webhook (for CI/CD)

```
Payload URL: https://your-wsl-runner.local:port/webhook
Content type: application/json
Secret: (create secure secret)
Events: Push, Deployment
Active: ✓
```

---

## ⚙️ GitHub Actions Setup

### Step 1: Create Workflows

Already created in `.github/workflows/`:
- `frontend.yml`
- `backend.yml`
- `deploy.yml`

### Step 2: Configure Self-Hosted Runner

**In mern-devops-infra**, go to **Settings → Actions → Runners**:

1. Click **New self-hosted runner**
2. Select: Linux, X64
3. Follow setup instructions (documented in [WSL_SETUP_GUIDE.md](./WSL_SETUP_GUIDE.md))
4. Runner should appear as "idle" when connected

### Step 3: Run Workflows on Self-Hosted Runner

Update workflows to use runner:

```yaml
jobs:
  deploy:
    name: Deploy to WSL
    runs-on: self-hosted  # Use self-hosted runner
    # ... rest of job
```

---

## ✅ Status Checks

### Step 1: Required Status Checks

In branch protection rules, add:

**Frontend Repo**:
```
Required Status Checks:
  • frontend / Test Frontend
  • frontend / Build Docker Image
```

**Backend Repo**:
```
Required Status Checks:
  • backend / Test Backend
  • backend / Build Docker Image
```

**Infra Repo**:
```
Required Status Checks:
  • Infrastructure Deploy / Validate Configuration
  • Infrastructure Deploy / Deploy to WSL
```

### Step 2: View Workflow Status

1. Go to **Actions** tab
2. View latest workflow run
3. All checks must pass before merge

---

## 🔗 Integration Checklist

- [ ] Three repositories created (infra, frontend, backend)
- [ ] Branch protection enabled on main (2 reviews required)
- [ ] Branch protection enabled on staging (1 review required)
- [ ] Branch protection enabled on dev (1 review required)
- [ ] Code owners file created (.github/CODEOWNERS)
- [ ] Submodules added to infra repo
- [ ] GitHub secrets configured
- [ ] Team members added with appropriate roles
- [ ] Webhooks configured (Discord/Slack optional)
- [ ] Self-hosted runner installed and connected
- [ ] GitHub Actions workflows validated
- [ ] Status checks passing on all pull requests

---

## 🧪 Test the Setup

### Create a Test PR

1. Create feature branch:
   ```bash
   git checkout -b test/github-setup
   echo "Test" > test.txt
   git add test.txt
   git commit -m "test: Verify GitHub setup"
   git push origin test/github-setup
   ```

2. Create pull request on GitHub

3. Verify:
   - [ ] GitHub Actions runs automatically
   - [ ] Status checks pass
   - [ ] Requires 2 reviews on main, 1 on staging/dev
   - [ ] Code owners are marked as reviewers

4. Get approvals and merge

5. Delete test branch

---

## 🚀 Next Steps

1. **Add CI/CD Automation**:
   - Workflows auto-run on push
   - Status checks block merging if failing

2. **Setup Deployment**:
   - Self-hosted runner deploys to WSL
   - Production deployments require reviews

3. **Monitor Workflows**:
   - Check Actions tab regularly
   - Fix failing tests before merging

4. **Document Contribution**:
   - Update CONTRIBUTING.md in each repo
   - Share Git workflow with team

---

## 📚 Additional Resources

- [GitHub Docs - Branch Protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Docs - Submodules](https://docs.github.com/en/repositories/working-with-submodules/about-submodules)
- [GitHub Docs - Actions](https://docs.github.com/en/actions)
- [GitHub Docs - Secrets](https://docs.github.com/en/actions/security-guides/encrypted-secrets)

---

**Last Updated**: January 2024  
**Status**: Ready for Production
