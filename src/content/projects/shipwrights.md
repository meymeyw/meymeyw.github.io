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

![First boat prototype](/public/media/shipwrights/boats-v0.png)

![Later boat prototype](/public/media/shipwrights/boats-v1.png)

The participant customizer lets visitors choose a boat variant and its colors before launch.

![Participant boat customization screen](/public/media/shipwrights/customize-ui.png)

The backend flow connects scanning, the participant customizer, the boat database, and the simulation.

![Boat scanning, persistence, customization, and simulation flow](/public/media/shipwrights/backend-struct.png)

## Generated world

The terrain tool exposes settings such as the terrain seed, sea level, and ocean depth. The shader controls the colors used across the shoreline and landscape.

![Boat swimming through the generated environment](/public/media/shipwrights/boat-swimming.png)

![Terrain generation study](/public/media/shipwrights/terrain-generation.png)

![Terrain shader study](/public/media/shipwrights/terrain-shader.png)

## Interface and collaboration

The development notes show boats roaming and accelerating in the simulation.

![Boats roaming in the project simulation, as shared during development](/public/media/shipwrights/boat-swimming-discord.png)

## Poster

![Shipyard exhibition poster iteration](/public/media/shipwrights/shipyard-poster-iteration.png)

[View or download the exhibition poster](/public/media/shipwrights/shipyard-poster.pdf).

> **Add your reflection:** What changed during the exhibition, and what would you improve in another iteration?
