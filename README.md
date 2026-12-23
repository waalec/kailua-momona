# Kailua Momona

A 3D learning game about bringing the Kailua ahupuaʻa on Oʻahu back to health.

Copyright (c) 2026 Alec Wagner. All rights reserved. The game's code and writing may not be copied, changed or republished without written permission. This does not claim any rights over Hawaiian knowledge, moʻolelo or place names, which belong to their communities.

Status: draft. The words have not yet been reviewed by a kumu or by the Kailua community. Until then, `index.html` carries a `noindex` line that asks search engines not to list the page. Delete that line at release.

## Running it

Plain files, nothing to build. Serve this folder over https. To try it locally, run `python3 -m http.server` here and open `http://localhost:8000`. Nothing is saved: every visit or refresh starts a new game. The browser only remembers the sound setting and whether the tutorial has been seen.

## Other people's work included here

- three.js r128 and OrbitControls: MIT License, see `lib/THREE-LICENSE.txt`.
- Lexend font: SIL Open Font License, see `fonts/OFL.txt`.
- Elevation: USGS 3D Elevation Program.
- Ahupuaʻa boundary, streams, wetlands and schools: State of Hawaiʻi Office of Planning and Sustainable Development, GIS Program.
