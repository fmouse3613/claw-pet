# Claw Pet

`Claw Pet` is a separate game-oriented project for turning OpenClaw Agents into interactive pet companions.

This repo is intentionally different from `Claw Home`:

- `Claw Home` is a desktop control center
- `Claw Pet` explores the direction of a networked 3D-ish pet game

## Demo Goal

This first demo is not just a UI mock.
It tries to answer a more important question:

> If an Agent became a pet character in a small online world, would it feel like a game instead of a dashboard?

## Current Demo Includes

- a room-like game scene
- a controllable pet character
- simulated remote pet / remote agent presence
- state-driven motion and mood switching
- interaction through movement, click, and space key
- an event log that feels closer to a game world than a settings panel

## Controls

- `WASD` / arrow keys: move
- `Space`: trigger an interaction line
- click the pet: direct interaction
- click the right-side state buttons: simulate agent state changes

## Run Locally

Open directly:

```bash
open index.html
```

Or serve it locally:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173
```

## Product Direction

Potential future phases:

1. replace the fake 3D room with real Three.js or Unity scenes
2. connect to real local / remote OpenClaw Agent status
3. add pairing and multiplayer pet presence
4. support click-to-chat, click-to-task, and room visits
5. grow into a real companion game with progression and decoration

## Author

FMouse
