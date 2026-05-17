Branch Protection Automation

This script automates applying branch-protection rules to the three repositories used in this project.

Prerequisites
- Python 3.8+
- `requests` package: `pip install requests`
- A GitHub Personal Access Token with `repo` scope (for org/repos, ensure appropriate permissions)

Files
- `configure_branch_protection.py`: the automation script

Usage

Dry-run (shows intended changes, does not apply):

```bash
python scripts/configure_branch_protection.py --owner yourusername
```

Apply changes (requires `GITHUB_TOKEN`):

```bash
export GITHUB_TOKEN=ghp_xxx
python scripts/configure_branch_protection.py --owner yourusername --apply
```

Or pass token directly (less secure):

```bash
python scripts/configure_branch_protection.py --owner yourusername --apply --token ghp_xxx
```

Options
- `--repos`: list of repositories to configure (defaults to `mern-devops-infra`, `mern-devops-frontend`, `mern-devops-backend`)
- `--branches`: list of branches (defaults to `main staging dev`)
- `--apply`: actually apply the changes; without this flag the script runs in dry-run mode

Notes
- The script prints the JSON payload it will send for each repo/branch.
- The script does not currently set protected status check contexts automatically; add required contexts to the `BRANCH_RULES` section at the top of the script if you need exact workflow names enforced.
- If your organization requires additional scopes or has GitHub Apps, you may need to adjust token permissions.

Safety
- The script supports dry-run by default to avoid accidental changes.
- Review printed payloads before running with `--apply`.

If you want, I can run this for you if you provide a token, or run it locally on your machine and report results.