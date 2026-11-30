This page collects a few pieces from my different Computer Graphics course.

<!-- The captions below use the visible project material as a starting point; add the assignment brief and exact techniques where needed. -->


## C++ volume rendering (2026)

> Ongoing work exploring the approach in [Per-Pixel Opacity Modulation for Feature Enhancement in Volume Rendering](https://ieeexplore.ieee.org/document/5406522/) and investigating this question:

### Can per-pixel opacity modulation visualizations have interactive framerates of 30+ on an RTX 3070, eliminating the need for relevance map downsampling to achieve high resolution renders?


<img src="/public/media/introvis/drake-relevance-function.png" alt="Drake meme comparing a user-defined opacity transfer function with an accumulated relevance-function map." width="1676" height="644">

<img src="/public/media/introvis/bonsai-cppvolrend.png" alt="Bonsai dataset volume rendered by the C++ volume-rendering project." width="2880" height="1700">

<!-- > **Add project notes:** Describe the data, rendering approach, and any performance or visual challenges. -->

<!-- ## Reflection -->

<!-- > **Add a reflection:** Which graphics concept from the course was most useful in later projects? -->


## Intro visualization labs (2025)

Writing my first ray-tracer and zbuffer in the classic Cornell Box (along with a moving starfield)

Recent run and render of the old course work: 

<img src="/public/media/introvis/box2.png" alt="Console output and an SDL render of a Cornell box scene from the graphics lab." width="1600" height="876">

Screenshots from lab report write-up at the time showing camera movement implementation, bugs, final render and a starfield:

<img src="/public/media/introvis/camera.png" alt="Camera rotation code beside two SDL renders of the Cornell box scene." width="1152" height="408">

<img src="/public/media/introvis/interpolate.png" alt="Before-and-after interpolation code with three ray-traced scene results." width="1792" height="946">

<!-- <img src="/public/media/introvis/lightsource.png" alt="Report excerpt comparing Cornell box renders with different light sources." width="1180" height="760"> -->

<img src="/public/media/introvis/box.png" alt="Cornell box scene rendered with a red box, blue box, and colored walls." width="534" height="584" style="display: inline-block; width: 40%; margin: 0 10px 10px 0;">
<img src="/public/media/introvis/starfield.gif" alt="Animated star field from the graphics lab." width="800" height="639" style="display: inline-block; width: 55%; margin: 0 10px 10px 0;">

<br>

## Sphere rendering (2024)

The sphere exercise compares Gouraud shading controls, including ambient, diffuse, and specular reflections, alongside the light position.

<img src="/public/media/introvis/sphere.png" alt="Gouraud-shaded sphere showing the effect of lighting controls." width="1219" height="1253" style="width: 40%; float: right; margin: 0 15px 15px 0;">

<!-- > **Add project notes:** Describe the rendering technique, lighting setup, and what you learned while building this scene. -->
