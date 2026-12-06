# Ashapura Manager starter

## Publish
1. Create a GitHub repository named `ashapura-manager`.
2. Upload all four app files to the repository root.
3. Open Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
4. Open the published Pages URL in Chrome on Android.
5. Chrome menu ⋮ → Install app / Add to Home screen.

## Security and limits
- This is an installable PWA, not a native APK.
- Data is encrypted in the current browser using PBKDF2 and AES-GCM and stored locally. It is not synced to GitHub.
- Download encrypted backups manually. Keep password and backup separate and safe.
- Lost password + lost backup means unrecoverable data.
- The app has not been independently security-audited. Test using dummy data first. Get permission before storing family members' documents.
- GitHub Pages serves the app code publicly to anyone with its URL; the data itself is not uploaded by this app.
