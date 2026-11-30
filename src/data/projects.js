/**
 * A supported tag can be any short, readable category label. Tags are also
 * generated as the page's filter buttons.
 * @typedef {string} ProjectTag
 */

/**
 * @typedef {Object} Project
 * @property {string} id - Stable, unique identifier used by React.
 * @property {string} title - Project name shown on the card and in its dialog.
 * @property {number|string} year - Year or year range shown beside the title.
 * @property {string} summary - Short card description. The card shows two lines.
 * @property {ProjectTag[]} tags - Labels shown on the card and used for filtering.
 * @property {string} image - Site path to the card image, usually under public/media/.
 * @property {'cover'|'contain'} [imageFit='cover'] - `cover` fills and crops; `contain` fits the full image.
 * @property {string} [imageBackground] - CSS color behind a contained image, useful for transparent art.
 * @property {'blur'|'none'} [imageBackdrop='none'] - For a contained image, `blur` fills the area with a blurred copy.
 * @property {string} writeup - Markdown filename inside src/content/projects/.
 * @property {boolean} [ongoing=false] - Whether the project is still in progress.
 * @property {string} [preview] - Optional direct project/demo URL. Opens in a new tab.
 * @property {string} [repo] - Optional source repository URL. Opens in a new tab.
 */

/** @type {Project[]} */
export const projects = [
  {
    id: 'planetoids',
    title: 'Analog Planetoid',
    year: 2026,
    summary: 'Terraform a planet by playing a MIDI instrument.',
    tags: ['Simulation', 'Graphics'],
    image: '/media/planetoids/planet.gif',
    imageFit: 'contain',
    imageBackdrop: 'blur',
    ongoing: true,
    writeup: 'planetoids.md',
    // preview: 'https://github.com/the-shipwrights/the-shipyard',
    repo: 'https://github.com/planetoid-belt/analog-planetoid',
  },
  {
    id: 'shipwrights',
    title: 'The Shipyard',
    year: 2026,
    summary: 'Construct a boat from wooden blocks and send it to sea.',
    tags: ['Simulation', 'Web', 'Graphics'],
    image: '/media/shipwrights/skeppsvarvet-banner.svg',
    imageFit: 'cover',
    writeup: 'shipwrights.md',
    // preview: 'https://github.com/the-shipwrights/the-shipyard',
    repo: 'https://github.com/the-shipwrights/the-shipyard',
  },
  {
    id: 'introvis',
    title: 'Mixed course work',
    year: "2024-26",
    summary: 'A collection of introductory computer graphics works.',
    tags: ['Graphics', 'Simulation'],
    image: '/media/introvis/box.png',
    imageFit: 'contain',
    imageBackdrop: 'blur',
    ongoing: true,
    writeup: 'intro-graphics.md',
  },
  {
    id: 'overworked',
    title: 'Overworked',
    year: 2026,
    summary: 'Play as a fresh intern at The Company. Handle the dreary tasks nobody wants to do, impress the manager, and try to collect your paycheck.',
    tags: ['Game', 'Web'],
    image: '/media/overworked/logo.png',
    imageFit: 'contain',
    imageBackdrop: 'blur',
    writeup: 'overworked.md',
    preview: 'https://meymeyw.itch.io/overworked-demo',
    // repo: 'https://github.com/dh2650-overworked/Overworked',
  },
  {
    id: 'dokubolaget',
    title: 'Dokubolaget',
    year: 2026,
    summary: "A daily Pokedoku-style puzzle built around Systembolaget's product API.",
    tags: ['Web', 'Game'],
    image: '/media/dokubolaget/Dokubolaget.svg',
    imageFit: 'contain',
    imageBackground: '#F1E9D2',
    writeup: 'dokubolaget.md',
    preview: 'https://dokubolaget.se/',
  },
  {
    id: 'maestri-2025',
    title: 'Maestri 2025',
    year: 2025,
    summary: 'An interactive map for exploring connections and chart metrics across Spotify artists and global weekly top 200 data.',
    tags: ['Web'],
    image: '/media/infovis/maestri-cover.png',
    imageFit: 'contain',
    imageBackdrop: 'blur',
    writeup: 'maestri-2025.md',
    preview: 'https://maestri-2025.github.io/',
  },
  {
    id: 'music-memory-mayhem',
    title: 'Music Memory Mayhem',
    year: 2024,
    summary: 'A web game where players use the Spotify API to place songs on a timeline by release date.',
    tags: ['Game', 'Web'],
    image: '/media/dynwebb24/mmm-cover.png',
    imageFit: 'cover',
    writeup: 'music-memory-mayhem.md',
    preview: 'https://dynweb-project-cbb59.web.app/',
  },
  {
    id: 'modsim',
    title: 'Predator-prey behaviour',
    year: 2023,
    summary: 'A simple predator-prey boid simulation in Unity, along with other work from the course.',
    tags: ['Simulation', 'Graphics'],
    image: '/media/modsim/fish-2d.gif',
    imageFit: 'cover',
    writeup: 'modsim.md',
    // preview: 'https://www.youtube.com/watch?v=P1x8CXH9ubw',
  },
]
