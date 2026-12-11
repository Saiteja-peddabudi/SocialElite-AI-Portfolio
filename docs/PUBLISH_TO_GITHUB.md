# Publish the portfolio safely (Windows)

1. Extract this ZIP into a new folder, not your working project. Open that folder in File Explorer and review `README.md`, `SECURITY.md` and `docs/PROVENANCE.md`.
2. Visit https://github.com/new. Name the repository `SocialElite-AI`; choose **Private** first. Leave the automatic README, gitignore and license options unchecked. Click Create repository.
3. On the repository page, use the upload-files link to drag the CONTENTS of this extracted folder into GitHub. Include hidden dotfiles `.gitignore` and `.env.example` (turn on hidden items if needed); avoid adding any other folder. Commit the files. Alternatively use the Git commands below.
4. Check the repository's file list, inspect the configuration examples, and run a secret scanner. Enable GitHub secret scanning and push protection where available. Do not bypass a credential warning.
5. Review the upstream license notice and decide on a license for your own contributions. Keep the repository private until the review is complete. If you choose to make it public later, understand that copies made by others cannot necessarily be recalled.

## Git CLI option (instead of browser upload)

In a NEW Command Prompt opened inside the extracted portfolio folder, run:

```cmd
git init -b main
git add --dry-run .
git add .
git diff --cached --stat
git diff --cached
```

Review the staged files and contents before committing. Then run:

```cmd
git commit -m "Add sanitized SocialElite AI portfolio edition"
git remote add origin YOUR_NEW_PRIVATE_REPOSITORY_URL
git push -u origin main
```

Replace the remote placeholder with the HTTPS URL copied from the new private repository. Authenticate with your own GitHub account locally; never paste credentials into chat. If Git requests a commit email, use your GitHub-provided no-reply email if you prefer not to publish your personal address. No commands here alter the existing Cloudflare deployment.
