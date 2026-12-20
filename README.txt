CONTROLLER FAULT LOOKUP — OFFLINE PWA

Contents
  index.html            Original lookup and all original data
  app.css               Local offline styling
  pwa.js                Installation and offline status
  sw.js                 Offline service worker
  manifest.webmanifest  App name, icons and launch settings
  icons/                Home-screen icons

INSTALLATION
1. Extract the ZIP. Upload the contents of this folder to an HTTPS static
   web host, keeping the filenames and icons folder intact. Use a dedicated
   path for this app. No database or backend is required. A direct file://
   URL or an ordinary HTTP address on a phone will not install a service worker.
2. On your phone, open the hosted URL while connected to the internet.
3. Wait for "Offline ready." at the bottom of the app.
4. Android (Chrome): use Install in the app when offered, or select
   Install app / Add to Home Screen from the browser menu.
   iPhone (Safari): tap Share, Add to Home Screen, then Add. If offered,
   turn on Open as Web App. Launch the app from the Home Screen.
5. Open the installed app once while still online and confirm "Offline ready."
   Then turn on airplane mode, fully close the app and reopen it.
   Try a fault and adjustment search, and verify your changes persist.

Local testing on a computer: from this folder run
  python3 -m http.server 8000
then open http://localhost:8000 in a supported browser. Localhost is
allowed for service workers. A phone using your computer's LAN IP over
HTTP is not equivalent to localhost.

DATA
All previously supplied records are unchanged. The KCM831 parameter table has been added:
  TK — Tac32H/T: 1,172 faults; 484 adjustments
  TK — Tac20:      102 faults; 402 adjustments
  KONE KCM831:     298 faults; 289 adjustments
  Total:         1,572 faults; 1,175 adjustments

Changes are saved using the original browser localStorage key and schema.
They are local to the browser / app and website origin, not synchronized.
Existing edits from a different URL, browser or device do not automatically
transfer. The installed iPhone app can have separate storage from Safari.
Browser/site data removal, uninstall or storage eviction may erase changes
and require a fresh online setup. Keep the original file as a reference.

UPDATES
Publish the whole folder together. If modifying files for a future release,
change the CACHE version in sw.js so the worker fetches the new shell.
The service worker never clears or rewrites localStorage. Existing app
storage behavior is intentionally unchanged. The KCM831 parameter update merges missing codes into existing saved data once,
without overwriting edits. New embedded records in later releases may need a
separate data migration to appear in saved datasets.

No CDN, external fonts or other external application resources are required.

KCM831: eight collapsible menus (E, 1, 3, 4, 5, 6, 7, 8). Menu 6 only
contains references to separate drive parameter manuals. Regional defaults and
values are transcribed as printed; verify the applicable controller/software
revision and current manufacturer documentation before changing settings.

TAC32H/T: adjustment submenus are grouped by code prefix. B-Brake contains
all ADJ-B codes. Other lettered prefixes have their own menus; commands and
nonstandard codes remain accessible. Search opens matching groups automatically.

TAC20: adjustment submenus follow Smart FAST prefixes (TAC20 Diagnostics
4-Car-15); additional group prefixes use their descriptive names.
Unnumbered entries are grouped into car, group or car/group adjustments
and commands based on the existing classification. Search opens matches.
