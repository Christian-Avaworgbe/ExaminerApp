# Publishing Examiner on Google Play

Google's rules and screens change from time to time. If a step looks different, follow what the Play Console shows.

## Before you start

1. **Pick your app ID.** Open `android/app/build.gradle` and change `applicationId "com.examiner.app"` to your own, e.g. `com.yourname.examiner`. You can never change it after the first upload.
2. **Pick the app name.** Change `Examiner` in `android/app/src/main/res/values/strings.xml`. Set the same name in the content editor under **School, branding and grading**.
3. **Test** the `Examiner-test-apk` from GitHub on a real phone.

## 1. Create your signing key (once, keep it forever)

Google Play needs every update signed with the same key. Make one with Android Studio (**Build › Generate Signed App Bundle › Create new…**) or with this command (Java is installed with Android Studio):

```
keytool -genkeypair -v -keystore release.jks -alias examiner -keyalg RSA -keysize 2048 -validity 10000
```

Keep `release.jks` and its passwords in at least two safe places. **Never upload the key file itself to GitHub.**

## 2. Let GitHub sign your builds

Convert the key to text:

* Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("release.jks")) | Set-Clipboard`
* Mac/Linux: `base64 -i release.jks | pbcopy` (Mac) or `base64 -w0 release.jks` (Linux)

In your GitHub repository, open **Settings › Secrets and variables › Actions › New repository secret** and add:

| Name | Value |
|---|---|
| `KEYSTORE_BASE64` | the long text you copied |
| `KEYSTORE_PASSWORD` | the keystore password |
| `KEY_ALIAS` | `examiner` (or the alias you chose) |
| `KEY_PASSWORD` | the key password |

The next build's **Examiner-play-store** download contains a signed `app-release.aab`. The version code goes up automatically with every GitHub build.

## 3. Google Play Console

1. Create a developer account at play.google.com/console (one-time fee).
2. **Create app**: name, default language, "App", "Free".
3. **Set up your app** checklist:
   * **Privacy policy**: edit `pwa/privacy.html` (the yellow parts), upload, and use `https://YOUR-NAME.github.io/REPO-NAME/privacy.html`.
   * **App access**: all features are available without special access.
   * **Ads**: no ads.
   * **Content rating**: fill in the questionnaire (education, no violence and so on).
   * **Target audience**: 18 and over, or the ages you serve.
   * **Data safety**: if the leaderboard is off, the app collects no data. If it is on, declare "Name" as collected and shared for app functionality, sent encrypted, deletable on request.
   * **Store listing**: short and full description, `store/play-icon-512.png`, `store/play-feature-graphic-1024x500.png`, and at least 2 phone screenshots (take them on your phone).
4. **Testing**: personal developer accounts must first run a **closed test** with a group of testers for a period Google sets before production access. Upload the `.aab` to **Testing › Closed testing**, add testers by email, and follow the Console's instructions.
5. **Production**: when allowed, create a release, upload the `.aab`, and send it for review.

## Updating

* New questions only: upload a new `content/content.json` to GitHub. Phones pick it up within a day if you set the question-update link. No Play review is needed.
* App changes: upload the new `.aab` from the latest GitHub build as a new release.
