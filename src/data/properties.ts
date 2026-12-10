import heroAiImg from '../assets/images/hero_hyderabad_luxury_plots_1796926068962.jpg';
import clubhouseAiImg from '../assets/images/clubhouse_luxury_avenue_1796926070142.jpg';
import corridorAiImg from '../assets/images/corridor_future_city_1796926070129.jpg';
import villaAiImg from '../assets/images/blog_investment_lifestyle_1796926072421.jpg';
import twilightPromenadeAiImg from '../assets/images/luxury_twilight_promenade_1796927759960.jpg';
import vipLoungeAiImg from '../assets/images/luxury_interior_lounge_1796927760730.jpg';

export type ApprovalAuthority = 'HMDA' | 'DTCP' | 'FCDA';

export interface PriceExtraCharge {
  label: string;
  amount: number;
  unit: string;
  category: 'facing' | 'road' | 'finance' | 'fund';
}

export interface ProjectVenture {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  location: string;
  corridor: 'ORR Exit 12' | 'Bharat Future City';
  approvalAuthority: ApprovalAuthority;
  approvalCode: string;
  reraNumber: string;
  bankLoan: string;
  basicPrice: number;
  plotSizes: string;
  roadWidths: string;
  heroImage: string;
  brochureImage: string;
  galleryImages: { src: string; caption: string; alt: string }[];
  summary: string;
  highlights: string[];
  connectivity: { landmark: string; time: string }[];
  extraCharges: PriceExtraCharge[];
  note?: string;
  targetKeyword: string;
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/IMG-20261210-WA0005_22e86fee.jpg',
  heroAi: heroAiImg,
  clubhouseAi: clubhouseAiImg,
  corridorAi: corridorAiImg,
  villaAi: villaAiImg,
  twilightPromenadeAi: twilightPromenadeAiImg,
  vipLoungeAi: vipLoungeAiImg,
  sgdGrandArch: '/assets/aistudio/IMG-20261210-WA0076_adf80f3c.jpg',
  eliteCountyArch: '/assets/aistudio/IMG-20261210-WA0065_0b7621f5.jpg',
  siteCcRoad1: '/assets/aistudio/IMG-20261210-WA0050_d9945338.jpg',
  siteCcRoad2: '/assets/aistudio/IMG-20261210-WA0062_7e86f76f.jpg',
  siteCcRoad3: '/assets/aistudio/IMG-20261210-WA0063_2fbfdd27.jpg',
  droneOverview: '/assets/aistudio/IMG-20261210-WA0069_0c8b8609.jpg',
  droneAmenity: '/assets/aistudio/IMG-20261210-WA0073_4fdcdf83.jpg',
  droneGridCenter: '/assets/aistudio/IMG-20261210-WA0071_b83207c0.jpg',
  droneGridNorth: '/assets/aistudio/IMG-20261210-WA0075_44f7cbdf.jpg',
};

export const PRIMARY_SEO_KEYWORDS = [
  'Open Plots in Hyderabad',
  'HMDA Approved Plots in Adibatla',
  'Plots in Bharat Future City Yacharam',
  'Luxury Gated Community Plots near ORR Exit 12',
  'DTCP & RERA Approved Plots in Hyderabad',
] as const;

export const PROJECTS: ProjectVenture[] = [
  {
    id: 'sgd-elite',
    slug: 'sgd-elite-adibatla-orr-exit-12',
    name: 'SGD Elite',
    subtitle: 'HMDA & RERA Approved Gated Villa Plots',
    location: 'Adibatla (GHMC), Sagar Road, ORR Exit 12',
    corridor: 'ORR Exit 12',
    approvalAuthority: 'HMDA',
    approvalCode: 'LP No: 0800/HMDA/SWDL/2025',
    reraNumber: 'TG RERA: P02400010237',
    bankLoan: 'Bank Loan Available',
    basicPrice: 29000,
    plotSizes: '165 – 400 Sq.Yds',
    roadWidths: '40 ft & 100 ft Master Roads',
    heroImage: BRAND_ASSETS.sgdGrandArch,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0010_2bd213a0.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.sgdGrandArch,
        caption: 'Grand SGD Architectural Entrance Archway',
        alt: 'SGD Elite HMDA approved plots in Adibatla entrance arch',
      },
      {
        src: BRAND_ASSETS.siteCcRoad1,
        caption: 'Ready Cement Concrete Internal Roads & Curbing',
        alt: 'Developed CC roads at SGD Elite Adibatla open plots in Hyderabad',
      },
      {
        src: BRAND_ASSETS.siteCcRoad2,
        caption: 'Clear Demarcated Villa Plots with Avenue Palms',
        alt: 'Luxury gated community plots near ORR Exit 12 Adibatla site view',
      },
      {
        src: BRAND_ASSETS.clubhouseAi,
        caption: 'Lifestyle Landscape & Pavilion Vision',
        alt: 'Luxury landscaped park and clubhouse inspiration for SGD Elite Adibatla',
      },
    ],
    summary:
      'Positioned inside the GHMC limits of Adibatla along Sagar Road and minutes from ORR Exit 12, SGD Elite delivers ready-for-construction HMDA and TG RERA approved residential plots surrounded by TCS Adibatla, Tata Aerospace SEZ, and Foxconn’s southern growth belt.',
    highlights: [
      'HMDA Approved layout (LP No: 0800/HMDA/SWDL/2025) & TG RERA P02400010237',
      'Direct access to 100-feet Master Road and 40-feet CC internal avenues',
      'Underground drainage, electricity cabling, and continuous water supply lines',
      'Clear 100% Vaastu-compliant demarcations with instant bank loan eligibility',
    ],
    connectivity: [
      { landmark: 'ORR Exit 12 (Bongulooru)', time: '5 Mins' },
      { landmark: 'TCS Adibatla & Aerospace SEZ', time: '6 Mins' },
      { landmark: 'Wonderla Amusement Park', time: '10 Mins' },
      { landmark: 'RGIA Shamshabad International Airport', time: '22 Mins' },
    ],
    extraCharges: [
      { label: 'East Facing Plot', amount: 200, unit: 'Per Sq.Yd', category: 'facing' },
      { label: "40' Ft Road Facing Plot", amount: 300, unit: 'Per Sq.Yd', category: 'road' },
      { label: "40' Ft Road East Facing Plot", amount: 500, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'Any Corner Plot', amount: 500, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'North East Facing Plot', amount: 1000, unit: 'Per Sq.Yd', category: 'facing' },
      { label: '100 Ft Road Facing Plot', amount: 2000, unit: 'Per Sq.Yd', category: 'road' },
      { label: 'Bank Loan Processing', amount: 500, unit: 'Per Sq.Yd', category: 'finance' },
      { label: 'Mortgage Plots', amount: 500, unit: 'Per Sq.Yd', category: 'finance' },
    ],
    targetKeyword: 'HMDA Approved Plots in Adibatla',
  },
  {
    id: 'sgd-elevate',
    slug: 'sgd-elevate-ramdaspally-orr-exit-12',
    name: 'SGD Elevate',
    subtitle: 'HMDA & TG RERA Gated Plots at Bongulooru Junction',
    location: 'Ramdaspally, ORR Exit No 12, Bongulooru Junction',
    corridor: 'ORR Exit 12',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved Layout',
    reraNumber: 'TG RERA Registered',
    bankLoan: 'Bank Loan Available',
    basicPrice: 21000,
    plotSizes: '150 – 350 Sq.Yds',
    roadWidths: '40 ft & 100 ft Road Facing Options',
    heroImage: BRAND_ASSETS.siteCcRoad3,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0011_b75c232e.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.siteCcRoad3,
        caption: 'Wide Concrete Avenues & Demarcated Plots',
        alt: 'SGD Elevate luxury gated community plots near ORR Exit 12 Ramdaspally',
      },
      {
        src: BRAND_ASSETS.siteCcRoad1,
        caption: 'Finished Kerb Stones & Palm Plantation',
        alt: 'Developed CC roads at SGD Elevate Ramdaspally Hyderabad',
      },
      {
        src: BRAND_ASSETS.sgdGrandArch,
        caption: 'Secured SGD Community Entrance',
        alt: 'SGD Developers gated community entrance arch Hyderabad',
      },
      {
        src: BRAND_ASSETS.villaAi,
        caption: 'Custom Villa Construction Potential',
        alt: 'Contemporary villa built on open residential plot in Hyderabad',
      },
    ],
    summary:
      'Located at Ramdaspally right near ORR Exit 12 and Bongulooru Junction, SGD Elevate combines fast-appreciating South-East Hyderabad connectivity with a fully developed HMDA & TG RERA gated layout ready for immediate registration and villa construction.',
    highlights: [
      'HMDA Approved & TG RERA compliant open plots at Ramdaspally ORR Exit 12',
      'Choice of 40-feet and 100-feet road facing premium residential plots',
      'Full compound wall, avenue plantation, and underground stormwater drains',
      'High rental and resale demand driven by Kongara Kalan & Adibatla IT parks',
    ],
    connectivity: [
      { landmark: 'Bongulooru ORR Exit 12', time: '4 Mins' },
      { landmark: 'Foxconn Hardware Park (Kongara Kalan)', time: '8 Mins' },
      { landmark: 'Adibatla Aerospace Hub', time: '10 Mins' },
      { landmark: 'LB Nagar Metro Station', time: '25 Mins' },
    ],
    extraCharges: [
      { label: 'East Facing', amount: 300, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'Any Corner (SE, SW, NW)', amount: 500, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'North East Facing', amount: 1000, unit: 'Per Sq.Yd', category: 'facing' },
      { label: "40' Feet Road Facing", amount: 300, unit: 'Per Sq.Yd', category: 'road' },
      { label: "40' Feet Any Corner (SE, SW, NW)", amount: 800, unit: 'Per Sq.Yd', category: 'facing' },
      { label: "40' Feet North East Facing", amount: 1300, unit: 'Per Sq.Yd', category: 'facing' },
      { label: "100' Feet Road Facing", amount: 2000, unit: 'Per Sq.Yd', category: 'road' },
      { label: 'Bank Loan', amount: 500, unit: 'Per Sq.Yd', category: 'finance' },
      { label: 'Mortgage Plots', amount: 500, unit: 'Per Sq.Yd', category: 'finance' },
      { label: 'Corpus Fund', amount: 200, unit: 'Per Sq.Yd', category: 'fund' },
    ],
    targetKeyword: 'Luxury Gated Community Plots near ORR Exit 12',
  },
  {
    id: 'elite-future-county',
    slug: 'elite-future-county-bharat-future-city-yacharam',
    name: 'Elite Future County',
    subtitle: 'DTCP & TG RERA Gated Township in Bharat Future City',
    location: 'Bharat Future City @ Yacharam, Hyderabad',
    corridor: 'Bharat Future City',
    approvalAuthority: 'DTCP',
    approvalCode: 'DTCP L.P. No. 230/2021/H',
    reraNumber: 'TG RERA: P02400006514',
    bankLoan: 'Bank Loan Available',
    basicPrice: 16000,
    plotSizes: '150 – 333 Sq.Yds',
    roadWidths: '33 ft & 40 ft Blacktop Roads',
    heroImage: BRAND_ASSETS.eliteCountyArch,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0008_13cd61c1.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.eliteCountyArch,
        caption: 'Elite Future County Monumental Entrance Arch',
        alt: 'Elite Future County plots in Bharat Future City Yacharam entrance',
      },
      {
        src: BRAND_ASSETS.droneOverview,
        caption: 'Aerial Drone Panorama of Completed Blacktop Layout',
        alt: 'Aerial drone view of DTCP and RERA approved plots in Hyderabad Yacharam',
      },
      {
        src: BRAND_ASSETS.droneAmenity,
        caption: 'Central Amenity Park, Gazebo & Overhead Water Tank',
        alt: 'Park gazebo and overhead water tank at Elite Future County Yacharam',
      },
      {
        src: BRAND_ASSETS.corridorAi,
        caption: 'Bharat Future City Regional Growth Corridor',
        alt: 'Hyderabad expressway and Future City growth corridor aerial view',
      },
    ],
    summary:
      'Strategically placed inside Telangana’s flagship Bharat Future City growth zone at Yacharam, Elite Future County offers fully laid blacktop avenues, overhead water storage, landscaped parks, and verified DTCP (L.P. No. 230/2021/H) & TG RERA (P02400006514) approvals.',
    highlights: [
      'DTCP Approved (L.P. No. 230/2021/H) & TG RERA P02400006514 verified layout',
      'Completed BT roads, street lighting, overhead water tank & park gazebo',
      'Positioned right beside Telangana’s Bharat Future City & Pharma/AI Skill City zone',
      'Clear title deeds with bank loan availability for long-term wealth appreciation',
    ],
    connectivity: [
      { landmark: 'Bharat Future City Hub (Yacharam)', time: '5 Mins' },
      { landmark: 'Young India Skills University Corridor', time: '12 Mins' },
      { landmark: 'Sagar Highway (NH-765)', time: '10 Mins' },
      { landmark: 'ORR Exit 12 & Exit 13', time: '22 Mins' },
    ],
    extraCharges: [
      { label: 'East Facing', amount: 300, unit: 'Per Sq.Yd', category: 'facing' },
      { label: '40 Feet East Facing', amount: 500, unit: 'Per Sq.Yd', category: 'facing' },
      { label: '40 Feet Road Facing', amount: 300, unit: 'Per Sq.Yd', category: 'road' },
      { label: 'Any Corner (S/E, S/W, N/W) 33 Ft Road', amount: 500, unit: 'Per Sq.Yd', category: 'facing' },
      { label: '40 Feet Any Corner (S/E, S/W, N/W)', amount: 700, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'North East Facing 33 Ft Road', amount: 750, unit: 'Per Sq.Yd', category: 'facing' },
      { label: '40 Feet North East Facing', amount: 1000, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'Bank Loan', amount: 500, unit: 'Per Sq.Yd', category: 'finance' },
      { label: 'Corpus Fund', amount: 100, unit: 'Per Sq.Yd', category: 'fund' },
    ],
    note: 'Mortgage plots are not for sale.',
    targetKeyword: 'DTCP & RERA Approved Plots in Hyderabad',
  },
  {
    id: 'sgd-eon-city',
    slug: 'sgd-eon-city-bharat-future-city-yacharam',
    name: 'SGD Eon City',
    subtitle: 'FCDA & TG RERA Approved Investment Plots',
    location: 'Bharat Future City, Yacharam, Hyderabad',
    corridor: 'Bharat Future City',
    approvalAuthority: 'FCDA',
    approvalCode: 'FCDA No: 008820/FCDA/00061/SWDL/YCH/2025',
    reraNumber: 'TG RERA Registered',
    bankLoan: '50% Bank Loan Available',
    basicPrice: 11000,
    plotSizes: '150 – 300 Sq.Yds',
    roadWidths: '33 ft, 40 ft & 60 ft Wide Roads',
    heroImage: BRAND_ASSETS.droneGridCenter,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0009_83a8b0f9.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.droneGridCenter,
        caption: 'Top-Down Drone Grid of Plotted Infrastructure',
        alt: 'SGD Eon City plots in Bharat Future City Yacharam aerial grid',
      },
      {
        src: BRAND_ASSETS.droneGridNorth,
        caption: 'Northern Sector BT Roads & Demarcated Blocks',
        alt: 'FCDA approved open plots in Hyderabad Yacharam aerial layout',
      },
      {
        src: BRAND_ASSETS.droneAmenity,
        caption: 'Community Park & Water Infrastructure',
        alt: 'Gated community amenities and water tank in Yacharam Hyderabad',
      },
      {
        src: BRAND_ASSETS.droneOverview,
        caption: 'Full Township Connectivity & Green Belt',
        alt: 'Bharat Future City Yacharam open plot venture aerial panorama',
      },
    ],
    summary:
      'Designed as an accessible early-stage wealth builder in Bharat Future City, SGD Eon City offers FCDA-approved (008820/FCDA/00061/SWDL/YCH/2025) and TG RERA registered plots starting at ₹11,000 per Sq.Yd with 60-feet road frontage options and 50% bank loan support.',
    highlights: [
      'FCDA Approved (No: 008820/FCDA/00061/SWDL/YCH/2025) & TG RERA registered',
      'Most competitive entry price in Bharat Future City at ₹11,000 / Sq.Yd',
      '60-feet wide grand avenue road facing & North-East corner plot options',
      '50% bank loan availability with transparent zero-hidden-fee pricing',
    ],
    connectivity: [
      { landmark: 'Bharat Future City Core (Yacharam)', time: '6 Mins' },
      { landmark: 'Proposed Regional Ring Road (RRR)', time: '15 Mins' },
      { landmark: 'Sagar Road (NH-765)', time: '12 Mins' },
      { landmark: 'RGIA International Airport', time: '32 Mins' },
    ],
    extraCharges: [
      { label: 'East Plot', amount: 200, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'Any Corner Plot (S/E, S/W, N/W)', amount: 300, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'North East Plot', amount: 450, unit: 'Per Sq.Yd', category: 'facing' },
      { label: '60 Ft Road Face Plot', amount: 600, unit: 'Per Sq.Yd', category: 'road' },
      { label: '60 Ft Any Corner Plot (S/E, S/W, N/W)', amount: 700, unit: 'Per Sq.Yd', category: 'facing' },
      { label: '60 Ft North East Plot', amount: 1000, unit: 'Per Sq.Yd', category: 'facing' },
      { label: 'Bank Loan (50%)', amount: 500, unit: 'Per Sq.Yd', category: 'finance' },
      { label: 'Mortgage Plots', amount: 500, unit: 'Per Sq.Yd (or 50%)', category: 'finance' },
      { label: 'Corpus Fund', amount: 100, unit: 'Per Sq.Yd', category: 'fund' },
    ],
    targetKeyword: 'Plots in Bharat Future City Yacharam',
  },
];

export const CLIENT_STORIES = [
  {
    name: 'Raghavendra Rao K.',
    role: 'Senior Principal Architect, Financial District IT Corridor',
    project: 'SGD Elite — Adibatla ORR Exit 12',
    quote:
      'Before choosing SGD Elite, I verified the HMDA LP number (0800/HMDA/SWDL/2025) and TG RERA listing myself. The concrete roads were already laid before registration, and my bank loan cleared in nine working days with zero title queries.',
  },
  {
    name: 'Dr. Madhavi Latha Reddy',
    role: 'Consultant Physician, Banjara Hills',
    project: 'Elite Future County — Bharat Future City',
    quote:
      'We wanted two clear-title DTCP plots in Bharat Future City Yacharam for long-term family wealth. Walking on finished blacktop roads and seeing the overhead water tank and gazebo already built gave us complete confidence.',
  },
  {
    name: 'Sandeep & Priya Chary',
    role: 'Aerospace Systems Lead, Adibatla SEZ',
    project: 'SGD Elevate — Ramdaspally',
    quote:
      'Being six minutes from our Adibatla workplace and four minutes from ORR Exit 12 changed our commute plan completely. Transparent per-sq.yd extra charges meant zero surprises at the registration desk.',
  },
];
