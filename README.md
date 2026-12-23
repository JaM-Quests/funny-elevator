# Весёлый лифт / Funny Elevator v1.4

An original, offline-capable first-person raycasting comedy game with five floors, procedural textures, synthesized sound effects and responsive touch controls. No dependencies or network requests.

Open `dist/index.html` in a browser, or serve `dist` with `python3 -m http.server 8000 --directory dist`. On iPad, use the walking arrows, tap or hold the ↶/↷ camera buttons and press the action button (touch dragging is disabled to avoid host navigation gestures). On desktop: WASD, arrow keys and E or Space. Sound starts after a user gesture and can be muted.

Find the pink donut on each floor, return to the elevator and press the action button from inside it. Alternatively, let the goofy mascot Pupsik catch you: his hug clears the current floor automatically after a short comic celebration. After five floors you win.

Netlify: connect the GitHub repository, production branch `main`, publish directory `dist`, no build command.

Ten shuffled comic sound effects play when Pupsik catches the player; replay the last sound on the catch celebration screen; the next floor opens automatically or immediately via the next-floor button.

Tests: `node tests/game-logic.cjs && node tests/audio-logic.cjs && node tests/controls.cjs && node tests/progression.cjs`.
