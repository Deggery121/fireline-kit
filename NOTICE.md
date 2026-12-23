# Notices

Fireline Kit is a personal, noncommercial project. It is **not** an official product of NWCG,
the USDA Forest Service, the Department of the Interior, the National Weather Service or any agency.
It is a field aid only: always check the official publications and follow your agency's direction.

The app's own source code is under the license in `LICENSE`. The items below are bundled with the app
and are **not** covered by that license. **No copyright or control is claimed over them**: anyone may get
and use them from their original sources under those sources' own terms, and this project's license places
no limits on them.

## Government publications and forms (reference copies)

Page images, text or blank layouts from these publications are included so the app works offline.
U.S. federal government works are generally not subject to copyright in the United States (17 U.S.C. 105).

- Incident Response Pocket Guide (IRPG), PMS 461, January 2025, National Wildfire Coordinating Group (NWCG)
- Interagency Incident Business Management Handbook ("Yellow Book"), PMS 902, May 2025, NWCG
- Interagency Standards for Fire and Fire Aviation Operations ("Red Book"), 2026 (text for search)
- Crew Time Report (SF-261), Emergency Firefighter Time Report (OF-288), ICS 206 WF, ICS 214,
  Spot Weather Forecast Request (WS Form D-1), ICS 225 WF Incident Personnel Performance Rating (NFES 001576),
  ICS 213 General Message, NWCG Position Evaluation Record (June 2025), IQCS Responder Update Sheet: blank fillable PDFs filled in by the app
- Helicopter passenger briefing card (NFES 1132)
- 2024 Washington Interagency Incident Organizer (layout used for printing)
- U.S. Census Bureau 2024 Gazetteer, ZIP Code Tabulation Areas (ZIP centers for weather zone search)

Weather data comes live from the National Weather Service API (api.weather.gov).

## Fonts

Barlow and Barlow Condensed, Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow),
licensed under the SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).

## Icons

Interface icons are drawn from Lucide (https://lucide.dev), Copyright (c) Lucide Contributors,
licensed under the ISC License (`src/ui/icons.tsx` carries the path data; license text in `assets/Lucide-ISC.txt`).

The Google Play and App Store marks (`src/ui/GetApp.tsx`) are drawn from Simple Icons (https://simpleicons.org, CC0-1.0).
The marks are trademarks of Google LLC and Apple Inc., which do not endorse this app.

## Open-source libraries

The web bundle includes open-source packages, including React, React Native, React Native Web, Expo
pdf-lib (MIT License), react-native-svg (MIT License) and qrcode-generator by Kazuhiko Arase (MIT License;
"QR Code" is a registered trademark of DENSO WAVE INCORPORATED). Their license texts are in each package
under `node_modules/` after `npm ci`.

The website's GeoPDF map viewer uses PDF.js by Mozilla (Apache License 2.0), served from `pdfjs/` with
its license in `pdfjs/LICENSE`. The Android app draws maps with Android's built-in PDF renderer.

Background maps on the crew map: USGS Topo from The National Map, U.S. Geological Survey (public domain).
Map coordinates for older TerraGo GeoPDFs are converted from UTM with the standard transverse Mercator formulas.
