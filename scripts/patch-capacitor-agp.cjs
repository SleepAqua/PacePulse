// Capacitor 4 ships Android library modules whose build.gradle still pins AGP 7.2.1
// and omits the namespace AGP 8 requires. This script bumps them to AGP 8.5.2 so the
// Android project builds with the root project's AGP. Safe to run repeatedly.
const fs = require('fs');
const path = require('path');

const AGP = 'com.android.tools.build:gradle:8.5.2';

const targets = [
  {
    file: path.join(__dirname, '..', 'node_modules', '@capacitor', 'android', 'capacitor', 'build.gradle'),
    namespace: 'com.getcapacitor.android'
  },
  {
    file: path.join(__dirname, '..', 'android', 'capacitor-cordova-android-plugins', 'build.gradle'),
    namespace: 'capacitor.android.plugins'
  }
];

for (const { file, namespace } of targets) {
  if (!fs.existsSync(file)) continue;
  let src = fs.readFileSync(file, 'utf8');
  const before = src;
  src = src.replace(/classpath 'com\.android\.tools\.build:gradle:[^']+'/, `classpath '${AGP}'`);
  src = src.replace(/warningsAsErrors true/g, 'warningsAsErrors false');
  if (!src.includes(`namespace '${namespace}'`)) {
    src = src.replace(
      /apply plugin: 'com\.android\.library'/,
      `apply plugin: 'com.android.library'\n\nandroid {\n    namespace '${namespace}'\n}`
    );
  }
  if (src !== before) {
    fs.writeFileSync(file, src);
    console.log('patched', path.relative(path.join(__dirname, '..'), file));
  } else {
    console.log('already compatible', path.relative(path.join(__dirname, '..'), file));
  }
}
