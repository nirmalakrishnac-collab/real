import heroAiImg from '../assets/images/hero_hyderabad_luxury_plots_1796926068962.jpg';
import clubhouseAiImg from '../assets/images/clubhouse_luxury_avenue_1796926070142.jpg';
import corridorAiImg from '../assets/images/corridor_future_city_1796926070129.jpg';
import villaAiImg from '../assets/images/blog_investment_lifestyle_1796926072421.jpg';
import twilightPromenadeAiImg from '../assets/images/luxury_twilight_promenade_1796927759960.jpg';
import vipLoungeAiImg from '../assets/images/luxury_interior_lounge_1796927760730.jpg';

export type ApprovalAuthority = 'HMDA' | 'DTCP' | 'FCDA';
export type PropertyCategory =
  | 'Open Plots'
  | 'Villas'
  | 'High-Rise Apartments'
  | 'Commercial Spaces';
export type PropertyStatus =
  | 'Ongoing'
  | 'Ready to Move'
  | 'Under Construction'
  | 'Upcoming';
export type NeighbourhoodCategory =
  | 'Transport'
  | 'Education'
  | 'Healthcare'
  | 'Workplaces'
  | 'Entertainment';

export interface PriceExtraCharge {
  label: string;
  amount: number;
  unit: string;
  category: 'facing' | 'road' | 'finance' | 'fund';
}

export interface ProjectHighlightCard {
  title: string;
  detail: string;
  icon: 'area' | 'approval' | 'rera' | 'roads' | 'sizes' | 'facing' | 'price' | 'clubhouse';
}

export interface SpecificationItem {
  label: string;
  value: string;
}

export interface NeighbourhoodItem {
  landmark: string;
  distance: string;
  category: NeighbourhoodCategory;
}

export interface ProjectVenture {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: PropertyCategory;
  status: PropertyStatus;
  developer: string;
  location: string;
  corridor: 'ORR Exit 12' | 'Bharat Future City' | 'West Hyderabad';
  approvalAuthority: ApprovalAuthority;
  approvalCode: string;
  reraNumber: string;
  bankLoan: string;
  basicPrice: number; // > 0 for Open Plots priced per Sq.Yd (powers PlotCostCalculator)
  priceDisplay: string;
  priceUnitLabel: string;
  totalArea: string;
  totalUnits: string;
  plotSizes: string;
  roadWidths: string;
  heroImage: string;
  brochureImage?: string;
  floorPlanImage?: string;
  floorPlanLabel?: string;
  floorPlans?: { src: string; label: string }[];
  galleryImages: { src: string; caption: string; alt: string }[];
  summary: string;
  overviewParagraphs: string[];
  highlights: string[];
  highlightCards: ProjectHighlightCard[];
  specifications: SpecificationItem[];
  amenities: string[];
  connectivity: { landmark: string; time: string }[];
  neighbourhood: NeighbourhoodItem[];
  mapQuery: string;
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
  eonCityArch: '/assets/aistudio/image_7adc9416.png',
  eonCityMasterView: '/assets/aistudio/image_4a9c2fe4.png',
  eonCityAerialRoads: '/assets/aistudio/image_1a31a641.png',
  sgdEliteClubhouse: '/assets/aistudio/image_993e9111.png',
  sgdEliteVillas: '/assets/aistudio/image_2405939e.png',
  eliteFutureCountyArch: '/assets/aistudio/image_55165e11.png',
  eliteFutureCountyDrone: '/assets/aistudio/image_fd9d9175.png',
  eliteFutureCountyPark: '/assets/aistudio/image_2f5bb1e4.png',
};

export const PRIMARY_SEO_KEYWORDS = [
  'Open Plots in Hyderabad',
  'HMDA Approved Plots in Adibatla',
  'Plots in Bharat Future City Yacharam',
  'Luxury Gated Community Plots near ORR Exit 12',
  'DTCP & RERA Approved Plots in Hyderabad',
] as const;

/**
 * Flagship 4 SGD Developers Open Plot Estates (powering Home showcase, comparison matrix & Plot Cost Calculator)
 */
export const PROJECTS: ProjectVenture[] = [
  {
    id: 'sgd-elite',
    slug: 'sgd-elite-chinthapallyguda-adibatla',
    name: 'SGD Elite',
    subtitle: 'HMDA & TG RERA Approved Gated Open Plots in Adibatla',
    category: 'Open Plots',
    status: 'Ongoing',
    developer: 'SGD Developers',
    location: 'Chinthapallyguda, Ibrahimpatnam, Rangareddy',
    corridor: 'ORR Exit 12',
    approvalAuthority: 'HMDA',
    approvalCode: 'LP No: 0800/HMDA/SWDL/2025',
    reraNumber: 'TG RERA: P02400010237',
    bankLoan: 'Bank Loan Available',
    basicPrice: 29000,
    priceDisplay: '₹29,000*',
    priceUnitLabel: 'per Sq. Yard',
    totalArea: 'Approximately 20 Acres',
    totalUnits: '243 Residential Plots',
    plotSizes: '150, 167, 200, 300 & 700 Sq. Yards',
    roadWidths: '30 ft to 40 ft Wide CC Roads & 100 ft Master Access',
    heroImage: BRAND_ASSETS.sgdEliteClubhouse,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0010_2bd213a0.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.sgdEliteClubhouse,
        caption: 'Luxury 1,961 Sq. Yards Clubhouse & Swimming Pool Deck',
        alt: 'SGD Elite Chinthapallyguda Ibrahimpatnam 1,961 Sq. Yards luxury clubhouse and swimming pool',
      },
      {
        src: BRAND_ASSETS.sgdEliteVillas,
        caption: 'Contemporary Residential Streetscape & Future Villa Living Vision',
        alt: 'SGD Elite Chinthapallyguda Adibatla modern gated villa community streetscape',
      },
      {
        src: BRAND_ASSETS.siteCcRoad1,
        caption: 'Developed 30 ft to 40 ft Cement Concrete Internal Roads with Footpaths',
        alt: 'Developed CC roads at SGD Elite Chinthapallyguda Adibatla open plots in Hyderabad',
      },
      {
        src: BRAND_ASSETS.siteCcRoad2,
        caption: 'Clear Demarcated Residential Plots with Avenue Plantations',
        alt: 'Luxury gated community plots near ORR Exit 12 Adibatla site view',
      },
    ],
    summary:
      'Spread across approximately 20 acres with 243 residential plots in Chinthapallyguda village, Ibrahimpatnam Mandal (Adibatla), SGD Elite is an HMDA (LP No: 0800/HMDA/SWDL/2025) and TG RERA (P02400010237) approved gated community with a 1,961 Sq. Yards luxury clubhouse just 5 km from ORR Exit No. 12.',
    overviewParagraphs: [
      'SGD Elite is an HMDA-approved, TG RERA-registered open plot community by SGD Developers in Chinthapallyguda village, Ibrahimpatnam Mandal, Adibatla, Ranga Reddy District. Located near Bongloor Junction and ORR Exit No. 12, it is spread across approximately 20 acres and comprises 243 residential plots in a gated, well-planned layout.',
      'Plots are available in 150, 167, 200, 300, and 700 Sq. Yard sizes with North, East, West, South, and Corner facings, priced from ₹29,000* per Sq. Yard. The layout is developed with 30 ft to 40 ft wide internal CC roads with footpaths, underground drainage, underground electricity, an overhead water tank, a water pipeline connection to each plot, a full avenue compound wall, CCTV surveillance, and 24/7 security. A luxury clubhouse of 1,961 Sq. Yards adds to the community living experience.',
      'The layout carries HMDA approval (LP No: 0800/HMDA/SWDL/2025) and is TG RERA approved (RERA No: P02400010237). Adibatla is one of Hyderabad’s fast-developing growth corridors—SGD Elite is about 5 minutes (5 km) from Bongloor Junction at ORR Exit No. 12, 7 km from TCS Adibatla, 8 km from Tata Aerospace & IT/ITES SEZ, and 15 km from Foxconn. Wonderla Amusement Park is 12 km away, LB Nagar X Roads & Metro Station is around a 20-minute drive, and nearby institutions include Agastya Junior College (100 m), Keshav Memorial Engineering College (200 m), and IRIS Florets World School & Pallavi International School (1 km each).',
      'Looking for verified HMDA open plots in and around Adibatla or Hyderabad’s emerging growth corridors? SGD Prime Properties helps you explore suitable plots, verify official layout details, and arrange a private site visit.',
    ],
    highlights: [
      '20 Acres, 243 Residential Plots — HMDA LP No: 0800/HMDA/SWDL/2025 & TG RERA P02400010237',
      '1,961 Sq. Yards Luxury Clubhouse with 30 ft to 40 ft wide CC roads & footpaths',
      'Plot sizes of 150, 167, 200, 300 & 700 Sq. Yards across North, East, West, South & Corner facings',
      '5 km to ORR Exit 12, 7 km to TCS Adibatla & 100 m to Agastya Junior College',
    ],
    highlightCards: [
      { title: '20 Acres, 243 Plots', detail: 'Gated open plot community in Adibatla', icon: 'area' },
      { title: 'HMDA Approved Layout', detail: 'LP No: 0800/HMDA/SWDL/2025', icon: 'approval' },
      { title: 'TG RERA Approved', detail: 'RERA No: P02400010237', icon: 'rera' },
      { title: 'Wide Internal Roads', detail: '30 ft to 40 ft wide roads', icon: 'roads' },
      { title: 'Plot Sizes', detail: '150, 167, 200, 300 & 700 Sq. Yards', icon: 'sizes' },
      { title: 'All Facings', detail: 'North, East, West, South and Corner Plots', icon: 'facing' },
      { title: 'Price', detail: '₹29,000* per Sq. Yard', icon: 'price' },
      { title: 'Luxury Clubhouse', detail: '1,961 Sq. Yards clubhouse', icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Developer', value: 'SGD Developers' },
      { label: 'Total Area', value: 'Approximately 20 Acres (243 Plots)' },
      { label: 'Approval Authority', value: 'HMDA (Hyderabad Metropolitan Development Authority)' },
      { label: 'Layout Approval Number', value: 'LP No: 0800/HMDA/SWDL/2025' },
      { label: 'TG RERA Registration', value: 'P02400010237' },
      { label: 'Property Type', value: 'Open Plots · Gated Community' },
      { label: 'Location', value: 'Chinthapallyguda, Ibrahimpatnam, Rangareddy' },
      { label: 'Plot Sizes & Clubhouse', value: '150–700 Sq. Yards · 1,961 Sq. Yards Clubhouse' },
    ],
    amenities: [
      'Luxury Clubhouse (1,961 Sq. Yards)',
      'CC Roads with Footpaths (30 ft & 40 ft)',
      'Underground Drainage System',
      'Underground Electricity',
      'Overhead Water Tank',
      'Water Pipeline Connection to Each Plot',
      'Full Avenue Compound Wall',
      'CCTV Surveillance & 24/7 Security',
    ],
    connectivity: [
      { landmark: 'Bongloor Junction (ORR Exit 12)', time: '5 km' },
      { landmark: 'TCS Adibatla', time: '7 km' },
      { landmark: 'Tata Aerospace & IT/ITES SEZ', time: '8 km' },
      { landmark: 'Wonderla Amusement Park', time: '12 km' },
    ],
    neighbourhood: [
      { landmark: 'Bongloor Junction (ORR Exit No. 12)', distance: '5 km', category: 'Transport' },
      { landmark: 'TCS Adibatla', distance: '7 km', category: 'Workplaces' },
      { landmark: 'Tata Aerospace & IT/ITES SEZ', distance: '8 km', category: 'Workplaces' },
      { landmark: 'Ranga Reddy District Collectorate', distance: '15 km', category: 'Workplaces' },
      { landmark: 'Foxconn', distance: '15 km', category: 'Workplaces' },
      { landmark: 'Wonderla Amusement Park', distance: '12 km', category: 'Entertainment' },
      { landmark: 'LB Nagar X Roads & Metro Station', distance: '20 min drive', category: 'Transport' },
      { landmark: 'Keshav Memorial Engineering College', distance: '200 m', category: 'Education' },
      { landmark: 'Agastya Junior College', distance: '100 m', category: 'Education' },
      { landmark: 'IRIS Florets World School', distance: '1 km', category: 'Education' },
      { landmark: 'Pallavi International School', distance: '1 km', category: 'Education' },
    ],
    mapQuery: 'SGD Elite, Chinthapallyguda, Ibrahimpatnam, Rangareddy, Telangana',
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
    id: 'sgd-eon-city',
    slug: 'sgd-eon-city-kothapalli-yacharam',
    name: 'SGD Eon City',
    subtitle: 'First FCDA & TG RERA Approved Open Plots Township in Bharat Future City',
    category: 'Open Plots',
    status: 'Ongoing',
    developer: 'SGD Developers',
    location: 'Kothapalli, Yacharam, Bharat Future City',
    corridor: 'Bharat Future City',
    approvalAuthority: 'FCDA',
    approvalCode: 'LP NO: 008820/FCDA/00061/SWDL/YCH/2025',
    reraNumber: 'TG RERA: P02400011129',
    bankLoan: '50% Bank Loan Available',
    basicPrice: 11000,
    priceDisplay: '₹11,000*',
    priceUnitLabel: 'per Sq. Yard',
    totalArea: '200 Acres (Phase-1: 48 Acres)',
    totalUnits: '717 Residential Plots (Phase-1)',
    plotSizes: '150 – 600 Sq. Yards',
    roadWidths: '60 ft & 30 ft Black Top Roads with Footpaths',
    heroImage: BRAND_ASSETS.eonCityArch,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0009_83a8b0f9.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.eonCityArch,
        caption: 'SGD Eon City — Grand Architectural Entrance Archway at Kothapalli, Yacharam',
        alt: 'SGD Eon City Kothapalli Yacharam Bharat Future City grand entrance arch',
      },
      {
        src: BRAND_ASSETS.eonCityMasterView,
        caption: 'Master-Planned 200-Acre Township Vision (Phase-1: 48 Acres, 717 Plots)',
        alt: 'SGD Eon City Phase 1 master township layout view near Bharat Future City',
      },
      {
        src: BRAND_ASSETS.eonCityAerialRoads,
        caption: 'Developed 60 ft & 30 ft Black Top Internal Roads & Demarcated Plots',
        alt: 'SGD Eon City Kothapalli Yacharam aerial blacktop roads and residential plots',
      },
      {
        src: BRAND_ASSETS.droneAmenity,
        caption: 'Community Park, Gazebo & Overhead Water Tank Infrastructure',
        alt: 'Gated community park and water tank at SGD Eon City Yacharam',
      },
    ],
    summary:
      'Recognised as the first FCDA-approved layout (LP NO: 008820/FCDA/00061/SWDL/YCH/2025) and registered under TG RERA (P02400011129), SGD Eon City spans 200 acres (Phase-1: 48 acres with 717 residential plots) at Kothapalli, Yacharam near Bharat Future City starting at ₹11,000* per Sq. Yard.',
    overviewParagraphs: [
      "SGD Eon City Phase 1 is a thoughtfully planned residential open plot project located in Kothapalli, Yacharam Mandal, Ranga Reddy District, near Bharat Future City, Hyderabad. Spread across 48 acres with 717 residential plots, the project offers an opportunity for families and prospective plot buyers to own land in one of Hyderabad's emerging growth corridors.",
      'Recognised as the first FCDA-approved layout, SGD Eon City Phase 1 features 100% Vaastu-compliant planning and essential infrastructure for future residential development. The project offers a grand entrance arch, paver-block main roads, BT roads with footpaths, underground drainage, street lights, electricity, a full-avenue compound wall, an overhead water tank, and individual water pipeline connections to every plot.',
      'The project enjoys convenient connectivity to key roads and developing destinations, including the upcoming 4-lane Sagar Highway, 330-ft Ratan Tata Greenfield Road, S7 Radial Road, Yacharam, and Bharat Future City, all approximately 5 minutes away. With its planned infrastructure, FCDA approval, and location near Bharat Future City, SGD Eon City Phase 1 is worth exploring for those looking for residential open plots near Yacharam and Hyderabad.',
    ],
    highlights: [
      '200 Acres master township — Phase 1 covering 48 acres with 717 residential plots at Kothapalli, Yacharam',
      'First FCDA-approved layout (LP NO: 008820/FCDA/00061/SWDL/YCH/2025) & TG RERA No. P02400011129',
      '60 ft & 30 ft Black Top roads with footpaths, paver-block main roads, underground drainage & individual water pipelines',
      '0.5 km to Industrial Park, 1 km to Life Science Hub, 3 km to S7 150ft Radial Road & 12 km to Regional Ring Road (RRR)',
    ],
    highlightCards: [
      {
        title: 'SGD EON CITY PHASE-1',
        detail: 'Project area of 200 acres, with Phase 1 covering 48 acres (717 plots).',
        icon: 'area',
      },
      {
        title: 'FCDA Layout Approval',
        detail: 'LP NO: 008820/FCDA/00061/SWDL/YCH/2025',
        icon: 'approval',
      },
      {
        title: 'TG RERA Approval',
        detail: 'Project registered with TG RERA No. P02400011129',
        icon: 'rera',
      },
      {
        title: '60ft & 30ft Black Top Roads',
        detail: 'Paver-block main roads & BT roads with footpaths',
        icon: 'roads',
      },
      {
        title: '100% Clear Title & Vaastu',
        detail: 'Gated community with full-avenue compound wall',
        icon: 'facing',
      },
      {
        title: 'Direct Entry Price',
        detail: '₹11,000* per Sq. Yard with 50% Bank Loan',
        icon: 'price',
      },
    ],
    specifications: [
      { label: 'Developer', value: 'SGD Developers' },
      { label: 'Total Area', value: '200 Acres (Phase-1: 48 Acres · 717 Plots)' },
      { label: 'Approval Authority', value: 'FCDA (Future City Development Authority)' },
      { label: 'FCDA Layout Permit', value: 'LP NO: 008820/FCDA/00061/SWDL/YCH/2025' },
      { label: 'TG RERA Registration', value: 'P02400011129' },
      { label: 'Property Type', value: 'Open Plots · Gated Community' },
      { label: 'Location', value: 'Kothapalli, Yacharam, Bharat Future City' },
      { label: 'Connectivity', value: 'Nagarjuna Sagar Highway Near Yacharam' },
      { label: 'Road Widths', value: '60 ft & 30 ft Black Top Roads & Paver-Block Main Roads' },
      { label: 'Bank Loan & Status', value: 'Ongoing · 50% Bank Loan Available' },
    ],
    amenities: [
      '100% Clear Title & Vaastu',
      'Gated Community with Grand Entrance Arch',
      '60ft & 30ft Black Top Roads with Footpaths',
      'Paver-Block Main Roads',
      'Underground Drainage System',
      'Electricity & Street Lights',
      'Full-Avenue Compound Wall',
      'Overhead Water Tank & Individual Plot Water Pipelines',
    ],
    connectivity: [
      { landmark: 'Industrial Park', time: '0.5 km' },
      { landmark: 'Life Science Hub', time: '1 Km' },
      { landmark: 'S7 – 150ft Radial Road', time: '3 km' },
      { landmark: 'Regional Ring Road (RRR)', time: '12 Km' },
    ],
    neighbourhood: [
      { landmark: 'Industrial Park', distance: '0.5 km', category: 'Workplaces' },
      { landmark: 'Life Science Hub', distance: '1 Km', category: 'Workplaces' },
      { landmark: 'S7 – 150ft Radial Road', distance: '3 km', category: 'Transport' },
      { landmark: '330 ft Ratan Tata Greenfield Road', distance: '6 Km', category: 'Transport' },
      { landmark: '200ft Yacharam to Bandamailaram Road', distance: '6 Km', category: 'Transport' },
      { landmark: 'Regional Ring Road (RRR)', distance: '12 Km', category: 'Transport' },
      { landmark: 'Bharat Future City', distance: '15 km', category: 'Workplaces' },
      { landmark: 'FCDA Office', distance: '15 Km', category: 'Workplaces' },
      { landmark: 'Amazon Data Centre', distance: '15 km', category: 'Workplaces' },
      { landmark: 'Skill University', distance: '15 Km', category: 'Workplaces' },
      { landmark: 'Ibrahimpatnam', distance: '25 min', category: 'Transport' },
      { landmark: 'Outer Ring Road (ORR)', distance: '35 min', category: 'Transport' },
      { landmark: 'LB Nagar', distance: '45 min', category: 'Transport' },
    ],
    mapQuery: 'Kothapalli, Yacharam, Rangareddy, Telangana',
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
  {
    id: 'elite-future-county',
    slug: 'elite-future-county-medipally-yacharam',
    name: 'Elite Future County',
    subtitle: 'DTCP & TG RERA Gated Township in Medipally, Bharat Future City',
    category: 'Open Plots',
    status: 'Ongoing',
    developer: 'SGD Developers',
    location: 'Medipally, Yacharam, Bharat Future City',
    corridor: 'Bharat Future City',
    approvalAuthority: 'DTCP',
    approvalCode: 'L.P. No : 230/2021/H (Under FCDA Limits)',
    reraNumber: 'TG RERA: P02400006514',
    bankLoan: 'Bank Loan Available',
    basicPrice: 16000,
    priceDisplay: '₹16,000*',
    priceUnitLabel: 'per Sq. Yard',
    totalArea: 'Approximately 28 Acres',
    totalUnits: '326 Residential Plots',
    plotSizes: '150, 165, 200, 220, 250, 300, 400 & 450 Sq. Yards',
    roadWidths: '33 ft to 40 ft Wide Blacktop Roads',
    heroImage: BRAND_ASSETS.eliteFutureCountyArch,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0008_13cd61c1.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.eliteFutureCountyArch,
        caption: 'Elite Future County Grand Main Entrance Archway at Medipally, Yacharam',
        alt: 'Elite Future County plots in Bharat Future City Yacharam Medipally entrance arch',
      },
      {
        src: BRAND_ASSETS.eliteFutureCountyDrone,
        caption: 'Aerial Drone View of 28-Acre Completed Blacktop Layout & Overhead Water Tank',
        alt: 'Aerial drone view of Elite Future County DTCP approved plots in Medipally Yacharam',
      },
      {
        src: BRAND_ASSETS.eliteFutureCountyPark,
        caption: 'Landscaped Central Buddha Park, Four Gazebos, Play Area & Water Storage',
        alt: 'Landscaped park with gazebos and overhead water tank at Elite Future County Yacharam',
      },
    ],
    summary:
      'Spread across approximately 28 acres with 326 residential plots in Medipally, Yacharam Mandal (Bharat Future City), Elite Future County is a DTCP (L.P. No : 230/2021/H, under FCDA limits) & TG RERA (P02400006514) approved gated layout just 3 minutes from Nagarjuna Sagar Highway and 1.5 km from S7 150ft Radial Road.',
    overviewParagraphs: [
      'SGD Elite Future County is a residential open plot development by SGD Developers, located in Medipally, Yacharam Mandal, Ranga Reddy District, Telangana. Spread across approximately 28 acres, the project comprises 326 residential plots available in 150, 165, 200, 220, 250, 300, 400, and 450 Sq. Yard sizes across North, East, West, South, and Corner facings.',
      'Approved by DTCP under FCDA limits (L.P. No : 230/2021/H) and TG RERA approved (P02400006514), the gated layout is planned with 33 ft to 40 ft wide internal blacktop roads, avenue plantation, street lighting, overhead water tank with individual water pipeline connections, underground drainage, landscaped parks and open spaces, and a grand main entrance arch. Its location offers direct access to Yacharam, Bharat Future City, Nagarjuna Sagar Highway (3 min), S7 150ft Radial Road (1.5 km), and the 330ft Ratan Tata Greenfield Road (7 km).',
      'At SGD Prime Properties, we help customers explore verified plot opportunities with transparent project information, professional guidance, and dedicated assistance—from reviewing layout details to coordinating your site visit.',
    ],
    highlights: [
      '28 Acres, 326 Plots — DTCP Layout (Under FCDA Limits) L.P. No : 230/2021/H & TG RERA Approved',
      'Wide 33 ft to 40 ft internal roads, grand entrance arch, landscaped parks & avenue plantation',
      'Plot sizes of 150, 165, 200, 220, 250, 300, 400 & 450 Sq. Yards across North, East, West, South & Corner facings',
      '3 min to Nagarjuna Sagar Highway, 1.5 km to S7 150ft Radial Road & 7 km to 330ft Ratan Tata Greenfield Road',
    ],
    highlightCards: [
      { title: 'Elite Future County', detail: 'Total Project Area: 28 Acres (326 Plots)', icon: 'area' },
      { title: 'DTCP Layout (Under FCDA Limits)', detail: 'L.P. No : 230/2021/H', icon: 'approval' },
      { title: 'Wide Internal Roads', detail: 'Roads ranging from 33 to 40 feet wide', icon: 'roads' },
      { title: 'Plot Sizes Available', detail: '150, 165, 200, 220, 250, 300, 400 & 450 Sq. Yards', icon: 'sizes' },
      { title: 'RERA Status', detail: 'TG RERA Approved (P02400006514)', icon: 'rera' },
      { title: 'All Facings Available', detail: 'North, East, West, South, Corner Plots', icon: 'facing' },
      { title: 'Price', detail: '₹16,000* per Sq. Yard', icon: 'price' },
      { title: 'Parks & Open Spaces', detail: 'Landscaped Gardens, Gazebos & Avenue Plantation', icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Developer', value: 'SGD Developers' },
      { label: 'Total Area', value: 'Approximately 28 Acres (326 Plots)' },
      { label: 'Approval Authority', value: 'DTCP (Directorate of Town and Country Planning) · Under FCDA Limits' },
      { label: 'Layout Permit Number', value: 'L.P. No : 230/2021/H' },
      { label: 'TG RERA Registration', value: 'P02400006514 (TG RERA Approved)' },
      { label: 'Property Type', value: 'Open Plots · Gated Community' },
      { label: 'Connectivity', value: 'Nagarjuna Sagar Highway & Near RRR' },
      { label: 'Location', value: 'Medipally, Yacharam, Bharat Future City' },
    ],
    amenities: [
      'Gated Community',
      'Main Entrance Arch',
      'Parks & Open Spaces (Buddha Park & Gazebos)',
      'Avenue Plantation',
      '33 ft to 40 ft Wide Blacktop Internal Roads',
      'Street Lighting & Electricity Supply',
      'Overhead Water Tank & Water Pipeline Connections',
      'Underground Drainage & Compound Wall',
    ],
    connectivity: [
      { landmark: 'Nagarjuna Sagar Highway', time: '3 min' },
      { landmark: 'S7 150ft Radial Road', time: '1.5 km' },
      { landmark: '330ft Ratan Tata Greenfield Road', time: '7 km' },
      { landmark: 'Amazon Data Centre', time: '15 km' },
    ],
    neighbourhood: [
      { landmark: 'Nagarjuna Sagar Highway', distance: '3 min', category: 'Transport' },
      { landmark: '330ft Ratan Tata Greenfield Road', distance: '7 km', category: 'Transport' },
      { landmark: 'S7 150ft Radial Road', distance: '1.5 km', category: 'Transport' },
      { landmark: 'Bandarport Corridor Reach', distance: '9 min', category: 'Transport' },
      { landmark: 'Skill University', distance: '16 km', category: 'Workplaces' },
      { landmark: 'Amazon Data Centre', distance: '15 km', category: 'Workplaces' },
      { landmark: 'FCDA Office', distance: '15 km', category: 'Transport' },
    ],
    mapQuery: 'Elite Future County, Medipally, Yacharam, Telangana',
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
    id: 'sgd-elevate',
    slug: 'sgd-elevate-ramdaspally-orr-exit-12',
    name: 'SGD Elevate',
    subtitle: 'HMDA & TG RERA Gated Plots at Bongulooru Junction, ORR Exit 12',
    category: 'Open Plots',
    status: 'Ongoing',
    developer: 'SGD Developers',
    location: 'Ramdaspally, ORR Exit No. 12, Bongulooru Junction',
    corridor: 'ORR Exit 12',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved Layout',
    reraNumber: 'TG RERA Registered',
    bankLoan: 'Bank Loan Available',
    basicPrice: 21000,
    priceDisplay: '₹21,000*',
    priceUnitLabel: 'per Sq. Yard',
    totalArea: 'Gated Villa Plotted Estate',
    totalUnits: 'Ready-for-Registration Plots',
    plotSizes: '150 – 350 Sq. Yards',
    roadWidths: '40 ft & 100 ft Road Facing Options',
    heroImage: BRAND_ASSETS.siteCcRoad3,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0011_b75c232e.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.siteCcRoad3,
        caption: 'Wide Concrete Avenues & Demarcated Plots at Ramdaspally',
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
      'Located at Ramdaspally just minutes from ORR Exit No. 12 and Bongulooru Junction, SGD Elevate combines fast-appreciating South-East Hyderabad connectivity with a fully developed HMDA & TG RERA gated layout priced from ₹21,000* per Sq. Yard.',
    overviewParagraphs: [
      'SGD Elevate by SGD Developers is strategically positioned at Ramdaspally, right beside Bongulooru Junction and ORR Exit No. 12—offering seamless highway access toward Adibatla Aerospace SEZ, Kongara Kalan Foxconn Hardware Park, and Shamshabad Airport.',
      'Priced at ₹21,000* per Sq. Yard with full HMDA & TG RERA compliance, the estate features finished cement concrete avenues, 40 ft & 100 ft road-facing plot selections, underground stormwater drainage, full perimeter compound wall, and bank loan eligibility.',
    ],
    highlights: [
      'HMDA Approved & TG RERA compliant open plots at Ramdaspally ORR Exit No. 12',
      'Choice of 40-feet and 100-feet road facing premium residential plots',
      'Full compound wall, avenue plantation, and underground stormwater drains',
      'High rental and resale demand driven by Kongara Kalan & Adibatla IT parks',
    ],
    highlightCards: [
      { title: 'Prime ORR Exit 12', detail: 'Ramdaspally, Bongulooru Junction', icon: 'area' },
      { title: 'HMDA Approved', detail: 'Verified Statutory Layout', icon: 'approval' },
      { title: 'TG RERA Registered', detail: 'Clear Title & Instant Registration', icon: 'rera' },
      { title: 'Wide Road Access', detail: '40 ft & 100 ft Road Frontage', icon: 'roads' },
      { title: 'Plot Sizes', detail: '150 to 350 Sq. Yards', icon: 'sizes' },
      { title: 'Direct Price', detail: '₹21,000* per Sq. Yard', icon: 'price' },
      { title: 'Bank Loan Facility', detail: 'Leading Bank Approvals Ready', icon: 'facing' },
      { title: 'Ready Civil Works', detail: 'Finished CC Roads & Drains', icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Developer', value: 'SGD Developers' },
      { label: 'Location', value: 'Ramdaspally, ORR Exit No. 12, Bongulooru Junction' },
      { label: 'Approval Authority', value: 'HMDA & TG RERA' },
      { label: 'Property Type', value: 'Open Plots · Gated Community' },
      { label: 'Status', value: 'Ongoing · Ready for Registration' },
      { label: 'Plot Sizes', value: '150 – 350 Sq. Yards' },
      { label: 'Road Widths', value: '40 ft & 100 ft Road Facing Options' },
      { label: 'Financing', value: 'Bank Loan Available' },
    ],
    amenities: [
      'Secured Entrance Gate & 24/7 Watch',
      'Finished Cement Concrete (CC) Internal Roads',
      'Underground Drainage & Stormwater Lines',
      'Electricity Network & Street Lighting',
      'Water Supply Pipeline to Plots',
      'Full Perimeter Compound Wall',
      'Avenue Palm Plantation & Kerb Stones',
      '100% Vaastu-Compliant Plot Grid',
    ],
    connectivity: [
      { landmark: 'Bongulooru ORR Exit 12', time: '4 Mins' },
      { landmark: 'Foxconn Hardware Park (Kongara Kalan)', time: '8 Mins' },
      { landmark: 'Adibatla Aerospace Hub', time: '10 Mins' },
      { landmark: 'LB Nagar Metro Station', time: '25 Mins' },
    ],
    neighbourhood: [
      { landmark: 'Bongulooru ORR Exit No. 12', distance: '4 mins', category: 'Transport' },
      { landmark: 'LB Nagar Metro Station', distance: '25 mins', category: 'Transport' },
      { landmark: 'RGIA Shamshabad Airport', distance: '22 mins', category: 'Transport' },
      { landmark: 'Foxconn Hardware Park (Kongara Kalan)', distance: '8 mins', category: 'Workplaces' },
      { landmark: 'TCS Adibatla & Aerospace SEZ', distance: '10 mins', category: 'Workplaces' },
      { landmark: 'Ranga Reddy District Collectorate', distance: '10 mins', category: 'Workplaces' },
      { landmark: 'Wonderla Amusement Park', distance: '11 mins', category: 'Entertainment' },
      { landmark: 'International Schools near Bongloor', distance: '6 mins', category: 'Education' },
    ],
    mapQuery: 'Ramdaspally, Ibrahimpatnam, Rangareddy, Telangana',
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
];

/**
 * Complete Open Plots Hyderabad portfolio (4 SGD Developers Approved Open Plot Estates)
 */
export const ALL_PROJECTS: ProjectVenture[] = [...PROJECTS];

export const CLIENT_STORIES = [
  {
    name: 'Raghavendra Rao K.',
    role: 'Senior Principal Architect, Financial District IT Corridor',
    project: 'SGD Elite — Chinthapallyguda, Ibrahimpatnam (Adibatla)',
    quote:
      'Before choosing SGD Elite, I verified the HMDA LP number (0800/HMDA/SWDL/2025) and TG RERA listing myself. The concrete roads were already laid before registration, and my bank loan cleared in nine working days with zero title queries.',
  },
  {
    name: 'Dr. Madhavi Latha Reddy',
    role: 'Consultant Physician, Banjara Hills',
    project: 'Elite Future County — Medipally, Yacharam (Bharat Future City)',
    quote:
      'We wanted two clear-title DTCP plots in Bharat Future City Yacharam for long-term family wealth. Walking on finished blacktop roads and seeing the overhead water tank and gazebo already built gave us complete confidence.',
  },
  {
    name: 'Sandeep & Priya Chary',
    role: 'Aerospace Systems Lead, Adibatla SEZ',
    project: 'SGD Elevate — Ramdaspally, ORR Exit 12',
    quote:
      'Being ten minutes from our Adibatla workplace and four minutes from ORR Exit 12 changed our commute plan completely. Transparent per-sq.yd extra charges meant zero surprises at the registration desk.',
  },
];
