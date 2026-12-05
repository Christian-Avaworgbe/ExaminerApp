# Examiner: offline quiz app for university students

Students choose **Program → Level (100–400) → Semester → Course**, then practise by topic, take mixed quizzes, sit timed exam papers, review their mistakes and track their grades. Everything works offline.

## What's in this folder

| Folder / file | What it is |
|---|---|
| `Examiner.html` | The whole app in one file. **Open it in Chrome on your computer to create your questions.** |
| `www/index.html` | The same app; the build uses this copy. |
| `content/` | Put your exported questions here as `content.json` (see below). |
| `android/` | Android Studio project for the Play Store app. |
| `pwa/` | Files for the iPhone / web version. |
| `tools/bake.mjs` | Puts `content/content.json` inside the app before building. |
| `.github/workflows/build.yml` | Lets GitHub build the Android app and website for free. |
| `store/` | Play Store icon (512×512) and feature graphic (1024×500). |
| `PLAY_STORE.md` | Step-by-step guide to publishing on Google Play. |

## 1. Create your questions (on your computer)

1. Open `Examiner.html` in Chrome or Edge.
2. Go to **Settings** and tap the version line at the bottom **7 times**. Create your developer PIN.
3. In the **content editor**:
   * Add your programs (e.g. Computer Science) and their courses, each with its level, semester and units.
   * Add topics, study notes (you can load them from Word or PDF), and questions. There are 7 question types; questions can have images, maths (`$x^2$`), hints, a past-paper year and marks.
   * Use **Import Excel / CSV** to add many questions at once (download the template first).
   * Use **Generate with AI** to write questions from your lecture notes. Every question is shown to you for review before it is added.
   * Use **Check quality** to find duplicates, weak options and topics with too few questions.
   * Use **Exam papers** to make timed papers with sections and negative marking.
   * Under **School, branding and grading**, set the app name, logo, colour and grade scale.
4. Click **Export pack**, choose **Everything**, keep **Lock the pack** and **Include school settings** ticked, and save the file.
5. Rename it `content.json` and put it in the `content/` folder.

Your work is saved in that browser, so keep using the same browser on the same computer. Export regularly as a backup.

*Optional, for extra protection:* the key that locks packs is `APP_SECRET` inside the app. You can change it in a text editor, but it must be **identical** in `Examiner.html` and `www/index.html`, and you must re-export your pack afterwards.

## 2. Build the apps (free, using GitHub)

1. Create a free GitHub account and a **new repository** (private is fine).
2. Upload everything in this folder, including the hidden `.github` folder. Easiest: install GitHub Desktop, choose this folder, and publish.
3. In the repository, go to **Settings › Pages** and set **Source** to **GitHub Actions**.
4. Every upload starts a build (open the **Actions** tab; it takes about 6 minutes). When it is green:
   * **Examiner-test-apk** is an APK you can install on your own phone to test.
   * **Examiner-play-store** is the `.aab` file you upload to Google Play (signed once you follow `PLAY_STORE.md`).
   * Your **website** is live at `https://YOUR-NAME.github.io/REPO-NAME/`. iPhone users open it in Safari and choose **Share › Add to Home Screen**. It then works like an app, offline.
   * Your **question-update link** is `https://YOUR-NAME.github.io/REPO-NAME/content.json`.

## 3. Updating questions later

* **Without an app update (recommended):** in the content editor, go to **Online features**, paste your question-update link into **Automatic question updates**, and export again. From then on, uploading a new `content/content.json` to GitHub is enough: every phone downloads the new questions the next time it is online (once a day).
* **With an app update:** upload the new `content.json`; the next Play Store version also contains it. Phones keep each student's progress.

Courses carry a version number that rises whenever you change them and export. A phone never replaces newer content with older content.

## Building on your own computer instead

Install Node.js and Android Studio. Run `node tools/bake.mjs` in this folder, then open the `android` folder in Android Studio and use **Build › Generate Signed App Bundle / APK**.

## Notes and limits

* Locked packs use AES encryption, but the key must be inside the app, so they stop ordinary users, not a determined expert.
* The online leaderboard needs a free Supabase project (instructions are in the editor under **Online features**). Everything else works without internet.
* The developer area can't be found by normal users, but anyone who knows the 7-tap trick and your PIN can open it. Changes there only affect that one phone.
* Open-source libraries: KaTeX (MIT), JSZip (MIT), PDF.js (Apache 2.0). See `LICENSES.txt`.
