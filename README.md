# Fireline Kit

**Open the app: https://deggery121.github.io/fireline-kit/**

This repository holds only the built web app that GitHub Pages serves. The source code is kept in a private repository.

## Purpose

Fireline Kit is a pocket field aid for wildland fire. It puts the calculators, logs, forms and reference books
a crew uses on the line into one fast app that works without signal. The goal is a tool you can use under
stress: big buttons, few taps, paper-form layouts you already know, and nothing that needs an account (crew sharing is optional).

## Audience

Wildland firefighters, from crew members (FFT2/FFT1) to first-level fire managers (squad bosses, engine and
crew bosses, ICT5/ICT4, TFLDs). It is built for ground personnel, not dispatch or the overhead team.

## Features

**Weather and fire behavior**
- PIG (probability of ignition) calculator from the 2025 IRPG tables. Day and night rules, shading, aspect, slope.
- Belt weather log per incident: dry/wet bulb, RH from the printed belt-weather tables, wind, site details. Readings can carry a PIG.
- Spot weather forecast request (WS Form D-1), pre-filled from your log, printable as PDF.
- NWS fire weather zone lookup by GPS or ZIP *(phone app only for now; the web version shows sample text)*.
- National situation report (NICC) as text with an area filter, saved for no signal, and a link to NASA FIRMS.

**Incidents and reporting**
- Incidents with an active-incident block on the home screen.
- Size-up with an IRPG-order radio report script.
- Incident Organizer built from the size-up, printable.
- ICS 214 activity log per operational period, printable.
- Medical incident report (ICS 206 WF) with a radio-report script, printable.

**Time**
- Crew Time Report (CTR) entered like the paper form: groups, dittos, remark codes (T, H, E...), pay code and
  override, copy the previous day, review, sign, then save. Printable.
- OF-288 Emergency Firefighter Time Report built from your CTRs.

**Tools**
- Friction loss and pump pressure (1", 1½", 2" hose, elevation, wyes).
- Draft lift check.
- Coordinate converter (DD, DDM, DMS; longitude is always West).

**Files (offline)**
- Files shelf for PDFs and GeoPDF maps (up to 250 MB each), kept in this browser.
- Receive files from the Android app with no signal: join its Wi-Fi by QR code, download in Safari, then import.

**References (offline)**
- IRPG 2025 (PMS 461) as page images, searchable, by printed page number.
- Yellow Book (PMS 902, May 2025) page images, searchable, plus fillable Appendix A forms.
- Red Book (2026) text search.
- Helicopter passenger briefing card, 6 Minutes for Safety, links to SAFECOM and SafeNet.

## Scope

- **A field aid, not an official source.** Always check the official publication and follow your agency's
  direction. Not an NWCG, USFS, DOI or NWS product.
- **Your data stays on your device** unless you choose to share it. Everything works without an account.
  Optional crew sharing (Google sign-in) sends only the incidents and weather logs you tap Share on, and
  only approved members of your crew can see them. Live location sharing is off.
- **Android first.** The phone app is the main target; this web version is the first live test.
- **Not included:** dispatch or resource ordering, live crew tracking (built but switched off), maps, or payroll submission.
  Printed forms are for you to check, sign and turn in the usual way.

## How to use

1. Open **https://deggery121.github.io/fireline-kit/** in Chrome on your phone or computer.
2. Optional: in Chrome's menu, tap **Add to Home screen** so it opens like an app.
3. Tap the gear on **HOME** to open Settings: enter your name (it fills the observer and "prepared by" boxes),
   and pick Light, Dark or Match phone for the theme.
4. Tap **Start an incident** on HOME. HOME then shows that incident's quick logging (weather reading,
   214 activity log, crew time, size-up) and the calculators. Tap the incident's name for all its records;
   **Switch** changes the active incident.
5. Use the bottom tabs any time: **HOME, WEATHER, IRPG, MEDICAL, REFS**.
6. To print or send a form, open it and tap the PDF button, then print or share the file.

**About your data on the web version:** it is saved in this browser on this device only. Clearing your browser
data, using private/incognito mode or switching browsers or devices will lose it. Print or save PDFs of
anything you need to keep.

**GPS:** location is only read when you tap a "Use my location" button, and your browser will ask first.

## License

The app's own code is © 2026 Deggery121 under the **PolyForm Strict License 1.0.0** (see `LICENSE`).
You may use it for personal, educational and other noncommercial purposes. You may not redistribute it,
make apps or services from it, or sell it. This is a source-available license, not an OSI "open source" license.

NWCG and other government publications, forms and data bundled in the app are **not** claimed or controlled
by this project and are not covered by that license. See `NOTICE.md`.
