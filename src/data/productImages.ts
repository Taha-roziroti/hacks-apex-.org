/** Provider-supplied product stills (each file used once site-wide). */

export interface ProductStill {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const base = '/images/showcase';

export const PRODUCT_STILLS = {
  cloudDmaDashboard: {
    src: `${base}/apex-cloud-dma-dashboard-overlay.webp`,
    width: 1024,
    height: 576,
    alt: 'Apex Legends gameplay with a Cloud DMA dashboard window showing Hyper-V, TPM and Secure Boot status.',
  },
  fpsCombatTracers: {
    src: `${base}/apex-fps-combat-tracers-indoor.webp`,
    width: 1024,
    height: 577,
    alt: 'First-person Apex Legends view with muzzle flash, flying shell casings and enemy markers down a corridor.',
  },
  espOutdoorKnocked: {
    src: `${base}/apex-esp-outdoor-knocked-highlight.webp`,
    width: 1024,
    height: 576,
    alt: 'Apex Legends outdoor map with an enemy highlighted in green and a knocked player outlined in blue.',
  },
  aimbotFovSnap: {
    src: `${base}/apex-aimbot-fov-snap-lines.webp`,
    width: 1024,
    height: 576,
    alt: 'Apex Legends first-person view with a circular FOV ring, snap lines and labeled enemy boxes.',
  },
  espGlowTracers: {
    src: `${base}/apex-esp-enemy-glow-tracers.webp`,
    width: 800,
    height: 450,
    alt: 'Apex Legends scene with orange tracer lines pointing at a glowing green enemy on a rooftop.',
  },
  espFlatlineSkeleton: {
    src: `${base}/apex-esp-flatline-skeleton-labels.webp`,
    width: 1024,
    height: 640,
    alt: 'Apex Legends iron sights view with skeleton outlines, weapon labels and distance tags on distant players.',
  },
  gameplayCanyonHud: {
    src: `${base}/apex-gameplay-canyon-hemlok-hud.webp`,
    width: 1024,
    height: 576,
    alt: 'First-person Apex Legends rocky canyon fight with standard HUD health bars and a Hemlok rifle.',
  },
  gameplayIndoorSquad: {
    src: `${base}/apex-gameplay-indoor-squad-combat.webp`,
    width: 1024,
    height: 577,
    alt: 'Indoor Apex Legends firefight with a teammate, enemy on stairs and the standard match HUD visible.',
  },
  hudRingWarningTags: {
    src: `${base}/apex-hud-ring-warning-distance-tags.webp`,
    width: 1024,
    height: 576,
    alt: 'Apex Legends screen showing a ring-closure warning, knocked text and distance tags over enemies.',
  },
  espSkeletonsDoors: {
    src: `${base}/apex-esp-skeletons-through-doorways.webp`,
    width: 1024,
    height: 576,
    alt: 'Apex Legends hallway with colored skeleton outlines and rank labels visible through closed doors.',
  },
  espBoxesVending: {
    src: `${base}/apex-esp-boxes-vending-area.webp`,
    width: 1024,
    height: 576,
    alt: 'Apex Legends courtyard with red player boxes, green skeletons and rank labels beside vending machines.',
  },
  espIndoorAimLine: {
    src: `${base}/apex-esp-indoor-corridor-aim-line.webp`,
    width: 1024,
    height: 576,
    alt: 'First-person Apex Legends corridor with red aim lines, distance labels and boxed enemies ahead.',
  },
  espSilhouettesIndoor: {
    src: `${base}/apex-esp-silhouettes-indoor-corridor.webp`,
    width: 1024,
    height: 576,
    alt: 'Indoor Apex Legends bunk room with bright player silhouettes visible through walls and a doorway.',
  },
} as const satisfies Record<string, ProductStill>;