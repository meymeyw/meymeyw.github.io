## Skeppsvarvet (The Shipyard)

Skeppsvarvet is an interactive exhibition project made for the Advanced Graphics and Interaction course and exhibited at Tekniska museet. Visitors build a boat from wooden blocks, customize its colors, and launch it into a generated sea.

> Note: This was the most recent project and will in time be complemented with an interactive demo site

## My role

- Full-stack web development
- FastAPI backend and a Svelte frontend
- Terrain generation and shader work
- Networking for sharing the computer-vision output through Cloudflare tunnels

## Building and customizing boats

The early prototypes explore different block-built boat shapes and color combinations.

<img src="/public/media/shipwrights/boats-v0.png" alt="First prototype of a block-built boat." width="1190" height="798">

<img src="/public/media/shipwrights/boats-v1.png" alt="Later prototype of a block-built boat." width="1142" height="445">

The participant customizer lets visitors choose a boat variant and its colors before launch.

<img src="/public/media/shipwrights/customize-ui.png" alt="Participant screen for choosing a boat variant and its colors." width="430" height="900">

The backend flow connects scanning, the participant customizer, the boat database, and the simulation.

<img src="/public/media/shipwrights/backend-struct.png" alt="Diagram of the boat scanning, storage, customization, and simulation flow." width="728" height="585">

## Generated world

The terrain tool exposes settings such as the terrain seed, sea level, and ocean depth. The shader controls the colors used across the shoreline and landscape.

<img src="/public/media/shipwrights/boat-swimming.png" alt="Boat moving through the generated environment." width="899" height="310">

<img src="/public/media/shipwrights/terrain-generation.png" alt="Terrain generation study for the simulated shoreline." width="2202" height="882">

<img src="/public/media/shipwrights/terrain-shader.png" alt="Shader study showing color changes across the shoreline and landscape." width="2268" height="1412">

## Interface and collaboration

The development notes show boats roaming and accelerating in the simulation.

<img src="/public/media/shipwrights/boat-swimming-discord.png" alt="Development screenshot of boats moving through the project simulation." width="774" height="538">

## Poster

<img src="/public/media/shipwrights/shipyard-poster-iteration.png" alt="Poster design iteration for the Shipyard exhibition." width="1230" height="262">

[View or download the exhibition poster](/public/media/shipwrights/shipyard-poster.pdf).

> **Add your reflection:** What changed during the exhibition, and what would you improve in another iteration?
