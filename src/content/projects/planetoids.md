Analog Planetoid is an ongoing Godot project exploring a musical interface for terraforming a planet. The intended interaction is to play a MIDI instrument and translate its notes into visible changes to the terrain.

## Prototype

The prototype receives MIDI note events and exposes pitch and velocity in Godot's debug output. The captures show the hardware setup, incoming data, and current planet render.

<div class="planetoid-media">
  <img src="/public/media/planetoids/image.png" alt="Laptop running the Godot project beside a MIDI keyboard and interface, with incoming note events visible in the debug output." width="2160" height="2880">
  <div class="planetoid-media-side">
    <video src="/public/media/planetoids/20261112-1600-44.2946843.mp4" width="782" height="528" controls preload="metadata" aria-label="Recording of the Analog Planetoid prototype running with MIDI input">
      Your browser does not support the video element.
    </video>
    <img src="/public/media/planetoids/planet.gif" alt="Animated purple planet rotating against a star field." width="782" height="528">
  </div>
</div>

## Current focus

Currently we're working to reach an MVP where a participant can play an assortment of instruments to terraform, sprinkle flora, control the atmosphere and spawn simple simple life forms

<!-- The next implementation step is to map those values to visible terrain changes, so playing the instrument directly shapes the planet. The project is still at prototype stage; the media documents its input and visual experiments before that interaction is complete. -->
