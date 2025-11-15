# Frontal Auto-Update Publishing Guide

This guide explains how to set up automatic updates for Frontal using GitHub releases and electron-updater.

## Prerequisites

1. GitHub account
2. GitHub repository for Frontal
3. GitHub Personal Access Token (for publishing)

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository named `frontal`
3. Make it public or private (both work)
4. Don't initialize with README (we already have one)

## Step 2: Push Your Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/frontal.git
git push -u origin main
```

## Step 3: Generate GitHub Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "Frontal Auto-Update"
4. Select scopes:
   - ✅ `repo` (Full control of private repositories)
5. Click "Generate token"
6. **COPY THE TOKEN** - you won't see it again!

## Step 4: Configure Environment Variable

Create a `.env` file in the root directory:

```env
GH_TOKEN=your_github_token_here
```

Or set it as a system environment variable:

**Windows:**
```bash
setx GH_TOKEN "your_github_token_here"
```

**Mac/Linux:**
```bash
export GH_TOKEN="your_github_token_here"
```

## Step 5: Update package.json

Your `package.json` already has the publish configuration:

```json
"build": {
  "appId": "com.frontal.app",
  "productName": "Frontal",
  "publish": {
    "provider": "github",
    "owner": "YOUR_USERNAME",
    "repo": "frontal"
  }
}
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

## Step 6: Build and Publish

### First Release (v1.0.0)

```bash
# Build the app
npm run build:win

# The installer will be in release/ folder
# Upload it manually to GitHub Releases for the first time
```

1. Go to your GitHub repo → Releases → Create a new release
2. Tag: `v1.0.0`
3. Title: `Frontal v1.0.0`
4. Upload the `.exe` file from `release/` folder
5. Upload the `latest.yml` file from `release/` folder
6. Publish release

### Subsequent Updates (v1.0.1, v1.0.2, etc.)

1. Update version in `package.json`:
```json
{
  "version": "1.0.1"
}
```

2. Build and publish automatically:
```bash
npm run build:win
```

3. Publish to GitHub:
```bash
npx electron-builder --win --publish always
```

This will:
- Build the app
- Create installers
- Upload to GitHub Releases automatically
- Update `latest.yml` for auto-updates

## Step 7: How Auto-Update Works

1. User opens Frontal
2. App checks GitHub for new releases
3. If new version found, downloads in background
4. Shows notification: "Update available"
5. When download complete: "Update ready - Restart to install"
6. User clicks "Restart Now"
7. App installs update and restarts

## Testing Auto-Updates

1. Install version 1.0.0 on your PC
2. Publish version 1.0.1 to GitHub
3. Open the installed app
4. Wait 5-10 seconds
5. You should see update notification!

## Troubleshooting

### "Update not detected"
- Make sure `latest.yml` is uploaded to GitHub release
- Check that version in `package.json` is higher than installed version
- Verify `GH_TOKEN` is set correctly

### "Download failed"
- Check internet connection
- Verify GitHub release is public or token has access
- Check firewall isn't blocking electron-updater

### "Update won't install"
- Make sure app has write permissions
- Close all instances of Frontal
- Try running as administrator

## Publishing Checklist

Before each release:

- [ ] Update version in `package.json`
- [ ] Test the app locally
- [ ] Update CHANGELOG.md with changes
- [ ] Commit all changes
- [ ] Build: `npm run build:win`
- [ ] Publish: `npx electron-builder --win --publish always`
- [ ] Verify release on GitHub
- [ ] Test auto-update from previous version

## Advanced: Automatic Publishing with GitHub Actions

Create `.github/workflows/release.yml`:

```yaml
name: Release

on:
  push:
    tags:
      - 'v*'

jobs:
  release:
    runs-on: windows-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build and publish
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          npm run build:win
          npx electron-builder --win --publish always
```

Then just push a tag:
```bash
git tag v1.0.1
git push origin v1.0.1
```

GitHub Actions will automatically build and publish!

## Security Notes

- Never commit `.env` file with `GH_TOKEN`
- Keep your token secure
- Use GitHub Secrets for CI/CD
- Consider code signing for production releases

## Support

For issues with auto-updates:
- Check electron-updater logs in app console
- Verify GitHub release structure
- Test with `--publish never` first to debug locally

---

**Your app is now ready for automatic updates! 🚀**
