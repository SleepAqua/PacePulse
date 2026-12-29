# PacePulse

PacePulse is a compact, offline workout timer for HIIT and muscle training. It keeps workout history on your device, remembers your timer settings, and can play a random reward clip when a session completes.

## Download

- Web app (installable PWA): https://sleepaqua.github.io/demos/pacepulse/
  Open it in Chrome/Edge/Safari and choose "Install app" or "Add to Home Screen".
- Android APK: https://github.com/SleepAqua/PacePulse/releases/latest
  Download the `.apk` on your phone and allow installs from this source when prompted.
- Promo video (21 s, MP4): https://sleepaqua.github.io/assets/pacepulse-promo.mp4

The same code ships both ways: a Capacitor Android wrapper and a PWA built from `dist/`.

## Features
- HIIT Timer: configurable exercise/rest intervals and loop counts, with a random move each exercise interval
- Muscle Training: log sets and reps, with an automatic rest countdown between sets
- Just A Timer: a lightweight timer mode for ad-hoc timing (does not record history)
- Workout history: saved workouts by local calendar date, plus totals for the last 30 days
- Audio rewards: add audio files or a folder; a random clip plays when a session completes
- Remembers settings between visits, keeps the screen awake during a session, and shows a large glanceable timer with session progress
- Installable on Android home screens and on the desktop; works offline after the first load

## Quick start
1. Open the app in a browser or on your device (installed web app / Android app)
2. Choose a mode (`HIIT`, `Muscle Training`, or `Just A Timer`)
3. Configure minutes and seconds for exercise/rest
4. (Optional) Add audio files or a folder in the Audio panel
5. Tap `Start` to begin; use `Pause` when needed
6. View results in `History` (sessions from `Just A Timer` are not recorded)

## Privacy & offline
- All workout history and uploaded audio are stored locally using IndexedDB. Nothing is uploaded.
- The app works offline after installation.

## Changelog
### v1.7.0
- Settings (loops, exercise/rest times, muscle group, sets, rest) are remembered between visits
- Screen stays awake while a workout timer is running
- Larger timer display, phase badge and session progress bar; completion banner shown at the top of the app
- Audio can now be added as individual files or as a folder (file picker previously only allowed folders)
- History is filed under your local date instead of the UTC date, and new sessions appear in History without a reload
- Web build works from a sub-path (GitHub Pages), registers its service worker correctly and caches its app shell for offline use
- Android: version 1.7.0, signed release build, AGP 8.5.2

### v1.6.1
- Fix: `Just A Timer` no longer displays HIIT moves; only `HIIT` mode shows moves
- UI: renaming display label to `Just A Timer` (capital "A")

 ### v1.6
 - When running in the background, the app shows the remaining time in the notification bar

### v1.5
 - Ensure consecutive HIIT moves are from different categories to avoid repeating the same muscle group across loops
 - Minor fixes and improvements to HIIT move selection and timer resilience

### v1.4
- HIIT selection improved: next move will not be from the same category as the previous move
- Defaults updated: HIIT loops default to 20; Just a Timer loops default to 4; exercise default 2:00; rest default 0:00
- UI text update: in Just a Timer mode, `Exercise` -> `Do something`, and `Start Timer` -> `Start`

### v1.3
 - Random HIIT moves: HIIT mode now shows a randomized move each exercise loop to vary workouts
 - Documentation and UI polish

### v1.2
 - Background-running support: timers compensate for time spent while the app is backgrounded or hidden
 - UI polish: `Miscellaneous` mode now displays as **Just a timer** and its start button reads **Start Timer**
 - Calendar view: reduced calendar cell sizes so the history calendar fits better on narrow screens
- Background-running support: timers compensate for time spent while the app is backgrounded or hidden
- UI polish: `Miscellaneous` mode now displays as **Just a timer** and its start button reads **Start Timer**
- Calendar view: reduced calendar cell sizes so the history calendar fits better on narrow screens

### HIIT exercise pool
The app selects a random move at the start of each exercise interval from this pool:

Cardio
- Jumping Jacks
- High Knees
- Butt Kicks
- Skater Hops
- Burpees
- Mountain Climbers
- Jump Rope
- Lateral Shuffles
- Speed Squats
- Star Jumps
- Squat Jumps

Lower Body
- Air Squats
- Split Squats
- Reverse Lunges
- Walking Lunges
- Jump Lunges
- Wall Sit
- Single-Leg Squats
- Calf Raises
- Glute Bridges
- Step-Ups

Upper Body
- Push-Ups
- Incline Push-Ups
- Diamond Push-Ups
- Pike Push-Ups
- Triceps Dips
- Shoulder Taps
- Arm Circles
- Plank Up-Downs

Core
- Plank
- Side Plank
- Dead Bug
- Hollow Hold
- Russian Twists
- Bicycle Crunches
- Leg Raises
- Flutter Kicks
- V-Ups
- Bear Crawl Hold

Full Body
- Bear Crawls
- Crab Walks
- Inchworms
- Turkish Get-Up
- Thrusters
- Walkout Push-Ups
- Burpee Broad Jumps

### v1.1
- Allow users to upload a folder of audio files
- Incognito mode: optional mode that avoids recording workout history

### v1.0
- Packaged as an Android app via Capacitor

### v0.4
- Implemented workout history with calendar view
- Added IndexedDB persistence for uploaded audio
- Added pause/resume controls and countdown voice fallback

### Earlier
- Various improvements to audio playback, timers, and UI

## Building for Android (developer)
Prerequisites: Node.js, npm, JDK 17, Android SDK (platform 34).

```bash
npm install            # also patches Capacitor's Android module for AGP 8
npm run build
npm run cap:copy       # copies dist/ into android/app/src/main/assets/public
cd android
./gradlew assembleRelease   # Gradle 8.7 wrapper, AGP 8.5.2
```

The APK lands in `android/app/build/outputs/apk/release/app-release.apk`.

Release signing is read from `android/keystore.properties` (not committed):

```properties
storeFile=/absolute/path/to/pacepulse-release.jks
storePassword=...
keyAlias=pacepulse
keyPassword=...
```

Without that file the release build is unsigned. Keep the keystore somewhere safe — Play Store updates must be signed with the same key.

The web app deploys automatically to GitHub Pages from `main` via `.github/workflows/deploy-pages.yml`.

## Notes & troubleshooting
- Folder upload works in Chrome and most modern browsers; browser support for directory selection varies.
- If audio playback fails, check file formats (MP3/WAV) and browser permissions.
- For build errors on Android, ensure Android SDKs and Java are correctly installed and configured.
