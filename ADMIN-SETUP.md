# Secure Admin Setup (Firebase Authentication)

Your public site remains at `/Personal-Portfolio/` and the admin login is `/Personal-Portfolio/admin/`.

## One-time Firebase setup
1. Go to https://console.firebase.google.com/ and create a project.
2. Under **Build → Authentication → Sign-in method**, enable **Email/Password**.
3. Under **Authentication → Users**, click **Add user**. Enter your admin email (your login username) and a strong password. Do not put the password in code or GitHub.
4. Copy the **User UID** shown for this account.
5. Under **Project settings → General → Your apps**, register a **Web app** and copy its `apiKey`, `authDomain`, `projectId`, `appId`.
6. Open `admin/firebase-config.js` and replace the placeholders with those values and your User UID in `ADMIN_UID`.
7. In **Authentication → Settings → Authorized domains**, add `sangitnipurte.github.io` if not already listed.
8. Commit and push the files. Visit `https://sangitnipurte.github.io/Personal-Portfolio/admin/` and log in.

## Change password
Sign in to `/admin/`, click **Change password**, enter the current and new passwords, and save. Firebase handles credential validation and password update. You can also reset passwords from Firebase Console.

## Important security limits
- This authenticates the admin editor using Firebase Authentication and checks the permitted account UID. No password is stored in site files or localStorage.
- GitHub Pages is static hosting: **it cannot make the `/admin/` HTML/JS source private**. Client-side access checks are not server-side authorization. Your public portfolio content, repository code, and any committed images remain public.
- Editor changes are local drafts. Export `content.js` and push it to GitHub to publish. Firebase authentication does not automatically publish edits or securely store uploaded images.
- For truly private admin resources, secure cloud uploads, or one-click publishing, use a backend/CMS with server-enforced authorization and appropriate storage rules.
- Avoid storing private data or secrets in `content.js` or repository files.
