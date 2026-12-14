# Quiet Days — Rida's Room

A mobile-landscape first-person bedroom life-simulation prototype. This is an enhancement of the supplied prototype, not a rewrite: the room interactions, lighting, rain, notes, sleep flow, and generated sound effects are retained.

## Run locally

Three.js and the GLB assets are included locally. Serve the folder over HTTP so the external GLB assets can load:

```sh
cd quiet-days-enhanced
python3 -m http.server 8000
```

Open `http://localhost:8000`. No external network connection is required.

## Controls

- On a phone, drag the left half of the screen to walk and the right half to look.
- On a keyboard, use WASD to walk and drag/click to look and interact.
- Use **منظور ثالث** (or `C`) to see and follow Rida in third-person.
- Use **الهيكل** (or `J`) to show the rig bones.
- Interact with highlighted objects using the bottom action button.
- Use the speaker button to mute the generated ambience and effects.

## Character

`assets/rida-character.js` creates a reusable `THREE.SkinnedMesh` character with a named bone hierarchy, skin weights, basic walk/idle motion, and a skeleton-debug view. In this prototype Rida is intentionally a stylized procedural stand-in, not a finished realistic character model. The same factory is exposed as `window.createQuietDaysRida(THREE, scene)` for integration into another Three.js scene. Click **تنزيل Rida GLB** to export the rigged model with `Walk` and `Idle` animation clips.

## Models and audio

The supplied GLB furniture and props remain in the room. The desk, coffee cart, and encyclopedia set now use additional supplied GLB models from `assets/glb/`; remaining custom furniture is still procedural and can be replaced as more matching assets become available.

Rain, footsteps, and interaction sounds are generated with the Web Audio API; no recorded audio files were included. See [ASSET_SOURCES.md](ASSET_SOURCES.md) for asset provenance and license follow-up.
