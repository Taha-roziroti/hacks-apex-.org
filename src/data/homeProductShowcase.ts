import { SITE_ROUTES } from './placeholders';
import { PRODUCT_STILLS } from './productImages';

export interface HomeProductShowcaseRow {
  id: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  direct?: boolean;
}

const cloudStill = PRODUCT_STILLS.cloudDmaDashboard;
const reviewStill = PRODUCT_STILLS.espGlowTracers;

export const HOME_PRODUCT_SHOWCASE: HomeProductShowcaseRow[] = [
  {
    id: 'cloud-dma',
    title: 'Cloud DMA for Apex Legends',
    description:
      'Single-PC Hyper-V infrastructure, Windows requirements, and separate GREENWARD, Static Server, and AWS dependencies we describe.',
    href: SITE_ROUTES.cloudDma,
    linkLabel: 'Open Cloud DMA specifications',
    image: cloudStill.src,
    alt: cloudStill.alt,
    width: cloudStill.width,
    height: cloudStill.height,
    direct: true,
  },
  {
    id: 'review',
    title: 'Apex Legends cheats review',
    description:
      'Evaluation-focused walkthrough of advertised features, infrastructure requirements, and compatibility risks—not a duplicate sales pitch.',
    href: SITE_ROUTES.review,
    linkLabel: 'Read the evaluation write-up',
    image: reviewStill.src,
    alt: reviewStill.alt,
    width: reviewStill.width,
    height: reviewStill.height,
    direct: true,
  },
];