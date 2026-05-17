#!/usr/bin/env python3
"""
configure_branch_protection.py

Usage:
  # Dry-run (no changes):
  python configure_branch_protection.py --owner yourusername

  # Apply changes (requires GITHUB_TOKEN env var):
  GITHUB_TOKEN=ghp_xxx python configure_branch_protection.py --owner yourusername --apply

This script configures branch protection rules for multiple repositories and branches.
It uses the GitHub REST API and requires a token with `repo` scope.
"""

import os
import sys
import argparse
import json
from typing import List

try:
    import requests
except ImportError:
    print("Missing dependency: requests. Install with: pip install requests")
    sys.exit(1)

API_BASE = "https://api.github.com"

DEFAULT_REPOS = [
    "mern-devops-infra",
    "mern-devops-frontend",
    "mern-devops-backend",
]

BRANCH_RULES = {
    "main": {
        "required_status_checks": {"strict": True, "contexts": []},
        "enforce_admins": True,
        "required_pull_request_reviews": {
            "dismiss_stale_reviews": True,
            "require_code_owner_reviews": True,
            "required_approving_review_count": 2,
        },
        "restrictions": None,
        "allow_force_pushes": False,
        "allow_deletions": False,
    },
    "staging": {
        "required_status_checks": {"strict": True, "contexts": []},
        "enforce_admins": False,
        "required_pull_request_reviews": {
            "dismiss_stale_reviews": True,
            "require_code_owner_reviews": False,
            "required_approving_review_count": 1,
        },
        "restrictions": None,
        "allow_force_pushes": False,
        "allow_deletions": False,
    },
    "dev": {
        "required_status_checks": {"strict": False, "contexts": []},
        "enforce_admins": False,
        "required_pull_request_reviews": {
            "dismiss_stale_reviews": False,
            "require_code_owner_reviews": False,
            "required_approving_review_count": 1,
        },
        "restrictions": None,
        "allow_force_pushes": False,
        "allow_deletions": False,
    },
}


def set_branch_protection(owner: str, repo: str, branch: str, body: dict, token: str, apply: bool) -> bool:
    url = f"{API_BASE}/repos/{owner}/{repo}/branches/{branch}/protection"
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }

    print(f"\nConfiguring {owner}/{repo}@{branch}")
    print(json.dumps(body, indent=2))
    if not apply:
        print("Dry-run: not applying changes.")
        return True

    resp = requests.put(url, headers=headers, json=body)
    if resp.status_code in (200, 201):
        print(f"Applied protection for {repo}/{branch} (status {resp.status_code})")
        return True
    else:
        print(f"Failed to apply protection for {repo}/{branch}: {resp.status_code} - {resp.text}")
        return False


def main(argv: List[str]):
    parser = argparse.ArgumentParser(description="Configure GitHub branch protection rules for multiple repos.")
    parser.add_argument("--owner", required=True, help="GitHub owner or organization name")
    parser.add_argument("--repos", nargs="*", default=DEFAULT_REPOS, help="Repository names (default: infra, frontend, backend)")
    parser.add_argument("--branches", nargs="*", default=["main", "staging", "dev"], help="Branches to protect")
    parser.add_argument("--apply", action="store_true", help="Apply changes (requires GITHUB_TOKEN env var)")
    parser.add_argument("--token", help="GitHub token (optional; prefer GITHUB_TOKEN env var)")

    args = parser.parse_args(argv)

    token = args.token or os.getenv("GITHUB_TOKEN")
    if args.apply and not token:
        print("Error: --apply requires GITHUB_TOKEN env var or --token argument")
        sys.exit(2)

    success = True
    for repo in args.repos:
        for branch in args.branches:
            if branch not in BRANCH_RULES:
                print(f"No rule defined for branch '{branch}', skipping.")
                continue
            body = BRANCH_RULES[branch]
            # API expects enforce_admins as object in some versions; keep boolean for simplicity
            ok = set_branch_protection(args.owner, repo, branch, body, token or "", args.apply)
            success = success and ok

    if not success:
        print("\nOne or more operations failed.")
        sys.exit(3)

    print("\nDone.")


if __name__ == "__main__":
    main(sys.argv[1:])
