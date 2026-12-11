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
  myronMallFacade: '/assets/aistudio/1_bf50ccde.jpg',
  myronMallSiteView: '/assets/aistudio/2_9b57d664.jpg',
  myronMallRetail: '/assets/aistudio/3_046aed09.jpg',
  myronMallCinema: '/assets/aistudio/4_3b3ec90f.jpg',
  sereneVillas: '/assets/aistudio/1_s_a25f6e10.jpg',
  sereneKidsPlay: '/assets/aistudio/2_s_df255809.jpg',
  sereneWalkingTrack: '/assets/aistudio/3_s_0c68a99e.jpg',
  serenePickleball: '/assets/aistudio/4_s_d104a784.jpg',
  serenePool: '/assets/aistudio/5_s_5a9bb077.jpg',
  goldenLeafGate: '/assets/aistudio/image_a2203ff7.png',
  goldenLeafVillas: '/assets/aistudio/image_8be6940b.png',
  goldenLeafPlanEast: '/assets/aistudio/image_f2dc8555.png',
  goldenLeafPlanWest: '/assets/aistudio/image_b7eaf3e3.png',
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
    heroImage: BRAND_ASSETS.clubhouseAi,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0010_2bd213a0.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.clubhouseAi,
        caption: 'Luxury 1,961 Sq. Yards Clubhouse & Landscaped Poolside Pavilion',
        alt: 'SGD Elite Chinthapallyguda Ibrahimpatnam luxury clubhouse and open plots in Adibatla',
      },
      {
        src: BRAND_ASSETS.siteCcRoad1,
        caption: 'Developed 30 ft to 40 ft Cement Concrete Internal Roads with Footpaths',
        alt: 'Developed CC roads at SGD Elite Chinthapallyguda Adibatla open plots in Hyderabad',
      },
      {
        src: BRAND_ASSETS.siteCcRoad2,
        caption: 'Clear Demarcated Residential Plots with Avenue Palms',
        alt: 'Luxury gated community plots near ORR Exit 12 Adibatla site view',
      },
      {
        src: BRAND_ASSETS.sgdGrandArch,
        caption: 'Secured SGD Developers Gated Entrance Archway',
        alt: 'SGD Elite HMDA approved plots in Adibatla gated entrance',
      },
    ],
    summary:
      'Spread across approximately 20 acres with 243 residential plots in Chinthapallyguda village, Ibrahimpatnam Mandal (Adibatla), SGD Elite is an HMDA (LP No: 0800/HMDA/SWDL/2025) and TG RERA (P02400010237) approved gated community with a 1,961 Sq. Yards luxury clubhouse just 5 km from ORR Exit No. 12.',
    overviewParagraphs: [
      'SGD Elite is an HMDA & TG RERA approved gated open plot community by SGD Developers in Chinthapallyguda village, Ibrahimpatnam Mandal, Adibatla, Ranga Reddy District. Located near Bongloor Junction and ORR Exit No. 12, it spans approximately 20 acres and comprises 243 well-planned residential plots.',
      'Plots are designed in 150, 167, 200, 300, and 700 Sq. Yard sizes with North, East, West, South, and Corner facings priced from ₹29,000* per Sq. Yard. The layout features 30 ft to 40 ft wide CC internal roads with footpaths, underground drainage, underground electricity, overhead water tank with individual plot pipelines, full avenue compound wall, CCTV surveillance, 24/7 security, and a 1,961 Sq. Yards luxury clubhouse.',
      'Positioned in one of Hyderabad’s fastest-growing corridors, SGD Elite sits 5 km from Bongloor Junction (ORR Exit No. 12), 7 km from TCS Adibatla, 8 km from Tata Aerospace & IT/ITES SEZ, 12 km from Wonderla Amusement Park, and 15 km from Foxconn, with top colleges and schools starting just 100 m away.',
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
      { title: 'Wide Internal Roads', detail: '30 ft to 40 ft wide CC roads', icon: 'roads' },
      { title: 'Plot Sizes', detail: '150, 167, 200, 300 & 700 Sq. Yards', icon: 'sizes' },
      { title: 'All Facings', detail: 'North, East, West, South & Corner Plots', icon: 'facing' },
      { title: 'Direct Price', detail: '₹29,000* per Sq. Yard', icon: 'price' },
      { title: 'Luxury Clubhouse', detail: '1,961 Sq. Yards Clubhouse', icon: 'clubhouse' },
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
      { landmark: 'LB Nagar X Roads & Metro Station', distance: '20 min drive', category: 'Transport' },
      { landmark: 'TCS Adibatla', distance: '7 km', category: 'Workplaces' },
      { landmark: 'Tata Aerospace & IT/ITES SEZ', distance: '8 km', category: 'Workplaces' },
      { landmark: 'Ranga Reddy District Collectorate', distance: '15 km', category: 'Workplaces' },
      { landmark: 'Foxconn', distance: '15 km', category: 'Workplaces' },
      { landmark: 'Wonderla Amusement Park', distance: '12 km', category: 'Entertainment' },
      { landmark: 'Agastya Junior College', distance: '100 m', category: 'Education' },
      { landmark: 'Keshav Memorial Engineering College', distance: '200 m', category: 'Education' },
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
    subtitle: 'FCDA & TG RERA Approved Mega Plotted Township in Bharat Future City',
    category: 'Open Plots',
    status: 'Ongoing',
    developer: 'SGD Developers',
    location: 'Kothapalli, Yacharam, Bharat Future City',
    corridor: 'Bharat Future City',
    approvalAuthority: 'FCDA',
    approvalCode: 'FCDA No: 008820/FCDA/00061/SWDL/YCH/2025',
    reraNumber: 'TG RERA Registered',
    bankLoan: '50% Bank Loan Available',
    basicPrice: 11000,
    priceDisplay: '₹11,000*',
    priceUnitLabel: 'per Sq. Yard',
    totalArea: 'Mega Phase-1 Plotted Township',
    totalUnits: '700+ Plotted Units',
    plotSizes: '150 – 600 Sq. Yards',
    roadWidths: '33 ft, 40 ft, 60 ft & 100 ft Wide BT Roads',
    heroImage: BRAND_ASSETS.sgdGrandArch,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0009_83a8b0f9.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.sgdGrandArch,
        caption: 'SGD Eon City Grand Architectural Entrance Archway',
        alt: 'SGD Eon City Kothapalli Yacharam Bharat Future City grand entrance arch',
      },
      {
        src: BRAND_ASSETS.droneGridCenter,
        caption: 'Top-Down Drone Grid of Plotted Infrastructure in Kothapalli',
        alt: 'SGD Eon City plots in Bharat Future City Yacharam aerial grid',
      },
      {
        src: BRAND_ASSETS.droneGridNorth,
        caption: 'Northern Sector BT Roads & Demarcated Residential Blocks',
        alt: 'FCDA approved open plots in Hyderabad Yacharam aerial layout',
      },
      {
        src: BRAND_ASSETS.droneAmenity,
        caption: 'Community Park, Gazebo & Overhead Water Infrastructure',
        alt: 'Gated community amenities and water tank in Kothapalli Yacharam Hyderabad',
      },
    ],
    summary:
      'Located at Kothapalli, Yacharam inside Telangana’s flagship Bharat Future City zone, SGD Eon City offers FCDA-approved (008820/FCDA/00061/SWDL/YCH/2025) and TG RERA registered residential plots from ₹11,000* per Sq. Yard with wide 60 ft & 100 ft roads and 50% bank loan support.',
    overviewParagraphs: [
      'SGD Eon City by SGD Developers is a landmark open-plots development at Kothapalli, Yacharam Mandal right inside the Bharat Future City growth corridor along Nagarjuna Sagar Highway in South Hyderabad.',
      'Backed by FCDA approval (No: 008820/FCDA/00061/SWDL/YCH/2025) and TG RERA registration, the Phase-1 township features 700+ clear-title, 100% Vaastu-compliant plots ranging from 150 to 600 Sq. Yards with wide 33 ft, 40 ft, 60 ft, and 100 ft roads, underground electricity, STP-integrated drainage, overhead water tank, and individual plot water pipelines.',
      'Positioned close to the proposed Young India Skills University, AI City, Life Sciences Hub, Amazon Data Center zone, and Regional Ring Road (RRR), SGD Eon City delivers the strongest early-cycle appreciation entry point in Bharat Future City with 50% bank loan availability.',
    ],
    highlights: [
      'FCDA Approved (No: 008820/FCDA/00061/SWDL/YCH/2025) & TG RERA registered at Kothapalli, Yacharam',
      'Most competitive entry price in Bharat Future City at ₹11,000* per Sq. Yard with 50% Bank Loan',
      'Wide 33 ft, 40 ft, 60 ft & 100 ft internal roads with footpaths, underground power & STP',
      'Close to Bharat Future City, AI City, Skills University & Proposed Regional Ring Road (RRR)',
    ],
    highlightCards: [
      { title: 'Mega Township', detail: '700+ Plotted Units in Kothapalli', icon: 'area' },
      { title: 'FCDA Approved', detail: '008820/FCDA/00061/SWDL/YCH/2025', icon: 'approval' },
      { title: 'TG RERA Registered', detail: 'Clear Title & 100% Vaastu Layout', icon: 'rera' },
      { title: 'Grand Road Network', detail: '33 ft, 40 ft, 60 ft & 100 ft Roads', icon: 'roads' },
      { title: 'Flexible Plot Sizes', detail: '150 to 600 Sq. Yards', icon: 'sizes' },
      { title: 'Direct Entry Price', detail: '₹11,000* per Sq. Yard', icon: 'price' },
      { title: '50% Bank Loan', detail: 'Approved Housing Finance Support', icon: 'facing' },
      { title: 'Clubhouse & Pool', detail: 'Proposed Resort-Style Clubhouse', icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Developer', value: 'SGD Developers' },
      { label: 'Location', value: 'Kothapalli, Yacharam, Bharat Future City' },
      { label: 'Approval Authority', value: 'FCDA (Future City Development Authority)' },
      { label: 'Approval Number', value: '008820/FCDA/00061/SWDL/YCH/2025' },
      { label: 'Property Type', value: 'Open Plots · Gated Mega Township' },
      { label: 'Status', value: 'Ongoing' },
      { label: 'Plot Sizes', value: '150 – 600 Sq. Yards' },
      { label: 'Bank Loan', value: '50% Bank Loan Available' },
    ],
    amenities: [
      'Grand SGD Entrance Arch & 24/7 Manned Security',
      'Proposed Luxury Clubhouse & Swimming Pool',
      'Wide 33 ft, 40 ft, 60 ft & 100 ft Blacktop Roads',
      'Underground Electricity & Street Lighting',
      'Underground Drainage & STP Integration',
      'Overhead Water Tank & Pipeline to Every Plot',
      'Landscaped Gardens & Children’s Play Area',
      'Rainwater Harvesting Pits & Avenue Plantation',
    ],
    connectivity: [
      { landmark: 'Bharat Future City Core (Yacharam)', time: '5 Mins' },
      { landmark: 'Sagar Highway (NH-765)', time: '10 Mins' },
      { landmark: 'Proposed Regional Ring Road (RRR)', time: '15 Mins' },
      { landmark: 'RGIA International Airport', time: '32 Mins' },
    ],
    neighbourhood: [
      { landmark: 'Sagar Highway (NH-765)', distance: '10 mins', category: 'Transport' },
      { landmark: 'Proposed Regional Ring Road (RRR)', distance: '15 mins', category: 'Transport' },
      { landmark: 'RGIA Shamshabad International Airport', distance: '32 mins', category: 'Transport' },
      { landmark: 'Bharat Future City & AI City Hub', distance: '5 mins', category: 'Workplaces' },
      { landmark: 'Life Sciences & Pharma City Corridor', distance: '12 mins', category: 'Workplaces' },
      { landmark: 'Amazon Data Center Corridor', distance: '18 mins', category: 'Workplaces' },
      { landmark: 'Young India Skills University', distance: '10 mins', category: 'Education' },
      { landmark: 'Proposed Govt. Medical College Zone', distance: '14 mins', category: 'Education' },
      { landmark: 'International Sports Club Zone', distance: '12 mins', category: 'Entertainment' },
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
    approvalCode: 'DTCP L.P. No. 230/2021/H',
    reraNumber: 'TG RERA: P02400006514',
    bankLoan: 'Bank Loan Available',
    basicPrice: 16000,
    priceDisplay: '₹16,000*',
    priceUnitLabel: 'per Sq. Yard',
    totalArea: '28 Acres',
    totalUnits: '326 Residential Plots',
    plotSizes: '150 – 333 Sq. Yards',
    roadWidths: '33 ft & 40 ft Blacktop & Paver Roads',
    heroImage: BRAND_ASSETS.eliteCountyArch,
    brochureImage: '/assets/aistudio/IMG-20261210-WA0008_13cd61c1.jpg',
    galleryImages: [
      {
        src: BRAND_ASSETS.eliteCountyArch,
        caption: 'Elite Future County Monumental Entrance Arch at Medipally, Yacharam',
        alt: 'Elite Future County plots in Bharat Future City Yacharam Medipally entrance',
      },
      {
        src: BRAND_ASSETS.droneOverview,
        caption: 'Aerial Drone Panorama of Completed 28-Acre Blacktop Layout',
        alt: 'Aerial drone view of DTCP and RERA approved plots in Hyderabad Yacharam',
      },
      {
        src: BRAND_ASSETS.droneAmenity,
        caption: 'Central Amenity Park, Gazebo & Overhead Water Tank',
        alt: 'Park gazebo and overhead water tank at Elite Future County Medipally Yacharam',
      },
      {
        src: BRAND_ASSETS.corridorAi,
        caption: 'Bharat Future City Regional Growth Corridor',
        alt: 'Hyderabad expressway and Future City growth corridor aerial view',
      },
    ],
    summary:
      'Spanning 28 acres with 326 clear-title plots at Medipally, Yacharam inside Telangana’s Bharat Future City zone, Elite Future County features completed blacktop roads, overhead water storage, landscaped parks, and verified DTCP (L.P. No. 230/2021/H) & TG RERA (P02400006514) approvals.',
    overviewParagraphs: [
      'Elite Future County by SGD Developers is an established 28-acre gated open-plot venture with 326 Vaastu-compliant residential plots located in Medipally, Yacharam Mandal, Bharat Future City.',
      'Backed by DTCP Layout Permit (L.P. No. 230/2021/H) and TG RERA (P02400006514), the community is physically developed with completed blacktop and CC roads, footpaths, paver-block main avenues, underground drainage, street lighting, full avenue compound wall, overhead water tank with individual plot pipelines, children’s play park, and jogging tracks.',
      'Enjoy direct access to the 8-Lane Nagarjuna Sagar Highway, the 330 ft Ratan Tata Greenfield Road, S7 Radial Road, and Bharat Future City’s upcoming university and clean-tech employment zones.',
    ],
    highlights: [
      '28 Acres, 326 Plots — DTCP L.P. No. 230/2021/H & TG RERA P02400006514 verified layout',
      'Completed BT roads, grand entrance arch, street lighting, overhead water tank & park gazebo',
      'Close to 8-Lane Nagarjuna Sagar Highway, 330 ft Ratan Tata Greenfield Road & Future City',
      '100% Vaastu layout with bank loan availability (Mortgage plots not for sale)',
    ],
    highlightCards: [
      { title: '28 Acres, 326 Plots', detail: 'Developed layout in Medipally, Yacharam', icon: 'area' },
      { title: 'DTCP Approved', detail: 'L.P. No. 230/2021/H', icon: 'approval' },
      { title: 'TG RERA Approved', detail: 'RERA No: P02400006514', icon: 'rera' },
      { title: 'Finished Roads', detail: '33 ft & 40 ft Blacktop & CC Roads', icon: 'roads' },
      { title: 'Plot Sizes', detail: '150 to 333 Sq. Yards', icon: 'sizes' },
      { title: 'Direct Price', detail: '₹16,000* per Sq. Yard', icon: 'price' },
      { title: 'Bank Loan Ready', detail: 'Clear Title & Spot Registration', icon: 'facing' },
      { title: 'Parks & Gazebo', detail: 'Landscaped Gardens & Play Zones', icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Developer', value: 'SGD Developers' },
      { label: 'Total Area', value: '28 Acres (326 Plots)' },
      { label: 'Approval Authority', value: 'DTCP Telangana' },
      { label: 'Layout Permit Number', value: 'DTCP L.P. No. 230/2021/H' },
      { label: 'TG RERA Registration', value: 'P02400006514' },
      { label: 'Property Type', value: 'Open Plots · Gated Township' },
      { label: 'Location', value: 'Medipally, Yacharam, Bharat Future City' },
      { label: 'Status', value: 'Ongoing · Ready Civil Infrastructure' },
    ],
    amenities: [
      'Monumental Entrance Arch with Security Gate',
      'Blacktop & CC Roads with Footpaths',
      'Underground Drainage System',
      'Electricity Supply with LED Street Lights',
      'Overhead Water Tank & Pipeline to Every Plot',
      'Full Avenue Compound Wall',
      'Children’s Play Area & Landscaped Park Gazebo',
      'Walking / Jogging Tracks & Rainwater Harvesting',
    ],
    connectivity: [
      { landmark: 'Bharat Future City Hub (Yacharam)', time: '5 Mins' },
      { landmark: '8-Lane Nagarjuna Sagar Highway', time: '8 Mins' },
      { landmark: '330 ft Ratan Tata Greenfield Road', time: '10 Mins' },
      { landmark: 'ORR Exit 12 & Exit 13', time: '22 Mins' },
    ],
    neighbourhood: [
      { landmark: '8-Lane Nagarjuna Sagar Highway', distance: '8 mins', category: 'Transport' },
      { landmark: '330 ft Ratan Tata Greenfield Road', distance: '10 mins', category: 'Transport' },
      { landmark: 'ORR Exit 12 & Exit 13', distance: '22 mins', category: 'Transport' },
      { landmark: 'Bharat Future City (4th City) Hub', distance: '5 mins', category: 'Workplaces' },
      { landmark: 'Medipally Town & Police Station', distance: '4 mins', category: 'Workplaces' },
      { landmark: 'Young India Skills University Corridor', distance: '12 mins', category: 'Education' },
      { landmark: 'Ibrahimpatnam Educational Belt', distance: '15 mins', category: 'Education' },
      { landmark: 'Wonderla Amusement Park', distance: '25 mins', category: 'Entertainment' },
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
 * Extended Curated Hyderabad Portfolio (Commercial Spaces, Luxury Villas & High-Rise Apartments)
 * Synchronized with exact locations, approvals, pricing & connectivity from our Hyderabad listings
 */
export const EXTENDED_PORTFOLIO: ProjectVenture[] = [
  {
    id: 'myron-mall',
    slug: 'myron-mall-bachupally-hyderabad',
    name: 'Myron Mall',
    subtitle: 'HMDA & RERA Approved Commercial Mall & Multiplex with Day-One Rental Income',
    category: 'Commercial Spaces',
    status: 'Upcoming',
    developer: 'Myron Homes',
    location: 'Bachupally, Hyderabad',
    corridor: 'West Hyderabad',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved Commercial Mall',
    reraNumber: 'TG RERA: P02200011011',
    bankLoan: 'Commercial Investment Plan Available',
    basicPrice: 0,
    priceDisplay: '₹15,500 – ₹18,000',
    priceUnitLabel: 'per Sq. Ft **',
    totalArea: '5 acres',
    totalUnits: 'LG + UG + 7 Floors · Min. 1,000 Sq. Ft',
    plotSizes: '1000 – 1000 sq.yd · Min. Investment 1,000 Sq. Ft',
    roadWidths: '200-ft road facing, 5 min to ORR',
    heroImage: BRAND_ASSETS.myronMallFacade,
    brochureImage: BRAND_ASSETS.myronMallSiteView,
    floorPlanImage: BRAND_ASSETS.myronMallSiteView,
    floorPlanLabel: 'Site View — Miyapur to Gandimaisamma Road Entry, Exit & Driveway Layout',
    galleryImages: [
      {
        src: BRAND_ASSETS.myronMallFacade,
        caption: 'Myron Mall & Myron Cinemas — 200-ft Road Frontage Exterior Elevation',
        alt: 'Myron Mall Bachupally Hyderabad exterior architectural facade',
      },
      {
        src: BRAND_ASSETS.myronMallSiteView,
        caption: 'Site View — Miyapur to Gandimaisamma Road Entry, Exit & Driveway Layout',
        alt: 'Myron Mall Bachupally official site view and floor plan layout',
      },
      {
        src: BRAND_ASSETS.myronMallRetail,
        caption: 'Upper Ground Retail — Grand Multi-Level Shopping Atrium',
        alt: 'Myron Mall Bachupally upper ground retail atrium interior',
      },
      {
        src: BRAND_ASSETS.myronMallCinema,
        caption: 'Myron Cinemas — Luxury Multiplex Lounge & Concession Hall',
        alt: 'Myron Mall Bachupally multiplex cinema lobby interior',
      },
    ],
    summary:
      'Built across 5 acres in Bachupally in an LG + UG + 7 floor structure, Myron Mall is an HMDA approved, RERA registered (P02200011011) commercial mall and multiplex project offering day-one rental income at ₹80/sq.ft/month (₹80,000/month on 1,000 sq.ft.).',
    overviewParagraphs: [
      'Myron Mall is a large commercial mall and multiplex project in Bachupally, Hyderabad, developed by Myron Homes. Built across 5 acres in an LG + UG + 7 floor structure, it is an HMDA approved, RERA registered project (RERA No. P02200011011) for investors looking at commercial space for sale in Bachupally. Space is offered from ₹15,500 per sq. ft up to ₹18,000 per sq. ft, with a minimum investment of 1,000 sq. ft.',
      'The developer is offering rental income from day one at ₹80 per sq. ft per month, which works out to ₹80,000 per month on 1,000 sq. ft. For buyers comparing retail shops in Bachupally and mall investment options in Hyderabad, this shows the monthly rental income the developer is offering before the mall opens.',
      "The mall is planned around shopping and entertainment, with multiplex cinemas, food courts and premium restaurants, gaming zones, electronics and home décor stores, lifestyle stores, a salon and spa, groceries and supermarkets, and EV charging stations. Location is a strong point. The mall faces a 200-ft road, sits opposite Dr. Reddy's Laboratories, and is about 5 minutes from the ORR, 9 minutes from Miyapur Metro, 15 minutes from Hitech City and 20 minutes from Gachibowli. If you are looking for commercial property in Bachupally with strong road and metro connectivity, Myron Mall is worth a visit. Speak to the SGD Prime Properties team to check current availability.",
    ],
    highlights: [
      'HMDA approved project registered under RERA No. P02200011011 across 5 acres (LG + UG + 7 floors)',
      'Rental income from day one at ₹80 per sq. ft per month (₹80,000 per month on 1,000 sq. ft.)',
      "Prime frontage on a 200-ft road directly opposite Dr. Reddy's Laboratories, Bachupally",
      '5 minutes to ORR, 9 minutes to Miyapur Metro, 15 minutes to Hitech City & 20 minutes to Gachibowli',
    ],
    highlightCards: [
      {
        title: 'HMDA & RERA Approved',
        detail: 'HMDA approved project registered under RERA No. P02200011011.',
        icon: 'rera',
      },
      {
        title: '5-Acre Mall & Multiplex',
        detail: 'A large commercial development in Bachupally with LG + UG + 7 floors.',
        icon: 'area',
      },
      {
        title: 'Rental Income from Day One',
        detail: 'Rental income offered at ₹80 per sq. ft per month, or ₹80,000 per month on 1,000 sq. ft.',
        icon: 'price',
      },
      {
        title: 'Shopping & Entertainment',
        detail: 'Multiplex cinemas, food courts, gaming zones, lifestyle stores, supermarkets and more.',
        icon: 'clubhouse',
      },
      {
        title: '200-ft Road Facing',
        detail: "Prime frontage on a 200-ft road, opposite Dr. Reddy's Laboratories.",
        icon: 'roads',
      },
      {
        title: 'Connected to ORR, Metro & IT Hubs',
        detail: '5 minutes to ORR, 9 minutes to Miyapur Metro and 15 minutes to Hitech City.',
        icon: 'facing',
      },
    ],
    specifications: [
      { label: 'Developer', value: 'Myron Homes' },
      { label: 'Total Area', value: '5 acres' },
      { label: 'Approval Authority', value: 'HMDA' },
      { label: 'Property Type', value: 'Commercial Spaces' },
      { label: 'Location', value: 'Bachupally, Hyderabad' },
      { label: 'Status', value: 'Upcoming' },
      { label: 'Plot Area', value: '1000 – 1000 sq.yd' },
      { label: 'Floors', value: 'LG + UG + 7 Floors' },
      { label: 'Minimum Investment', value: '1,000 Sq. Ft' },
      { label: 'Connectivity', value: '200-ft road facing, 5 min to ORR' },
      { label: 'RERA Registration Number', value: 'P02200011011' },
    ],
    amenities: [
      'Multiplex Cinemas',
      'Food Courts & Premium Restaurants',
      'Gaming Zones',
      'Electronics & Home Décor Stores',
      'Lifestyle Stores',
      'Salon & Spa',
      'Groceries & Supermarkets',
      'EV Charging Stations',
    ],
    connectivity: [
      { landmark: '200-ft Road (Mall Frontage)', time: 'Facing' },
      { landmark: "Dr. Reddy's Laboratories", time: 'Opposite' },
      { landmark: 'Outer Ring Road (ORR)', time: '5 min' },
      { landmark: 'Miyapur Metro', time: '9 min' },
    ],
    neighbourhood: [
      { landmark: '200-ft Road (Mall Frontage)', distance: 'Facing', category: 'Transport' },
      { landmark: "Dr. Reddy's Laboratories", distance: 'Opposite', category: 'Workplaces' },
      { landmark: 'Outer Ring Road (ORR)', distance: '5 min', category: 'Transport' },
      { landmark: 'Miyapur Metro', distance: '9 min', category: 'Transport' },
      { landmark: 'Hitech City', distance: '15 min', category: 'Workplaces' },
      { landmark: 'Gachibowli', distance: '20 min', category: 'Workplaces' },
    ],
    mapQuery: "Myron Mall, opp. to Dr. Reddy's Laboratories Ltd-2, Bachupally, Hyderabad, Telangana 500118",
    extraCharges: [],
    note: 'Minimum investment block: 1,000 Sq. Ft with day-one rental return of ₹80/sq.ft/month.',
    targetKeyword: 'Commercial Spaces in Bachupally Hyderabad',
  },
  {
    id: 'golden-leaf',
    slug: 'golden-leaf-villas-turkayamjal-orr-exit-12',
    name: 'Golden Leaf',
    subtitle: 'Ready-to-Move 3 & 4 BHK Duplex & Triplex Villas near ORR Exit 12',
    category: 'Villas',
    status: 'Ready to Move',
    developer: 'APR Group',
    location: 'Turkayamjal, Bongloor, ORR Exit 12, Hyderabad',
    corridor: 'ORR Exit 12',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved Layout',
    reraNumber: 'TS RERA: P02400006219',
    bankLoan: 'Approved Bank Loans Available',
    basicPrice: 0,
    priceDisplay: '₹1.42 Cr*',
    priceUnitLabel: 'onwards',
    totalArea: '45+ Acres',
    totalUnits: '548+ Duplex & Triplex Villas (G+2)',
    plotSizes: '165 Sq. Yards (3 BHK Duplex) & 180 Sq. Yards (4 BHK Triplex)',
    roadWidths: '30 ft and 40 ft wide internal roads',
    heroImage: BRAND_ASSETS.goldenLeafGate,
    floorPlans: [
      {
        src: BRAND_ASSETS.goldenLeafPlanEast,
        label: 'Type 01 — Duplex East Facing Villa (165 Sq.Yd · Ground, First & Second Floor: 965.0 SFT each)',
      },
      {
        src: BRAND_ASSETS.goldenLeafPlanWest,
        label: 'Type 04 — Triplex West Facing Villa (Ground, First & Second Floor: 1,025.0 SFT each with Home Theater)',
      },
    ],
    galleryImages: [
      {
        src: BRAND_ASSETS.goldenLeafGate,
        caption: 'Golden Leaf — Grand Gated Entrance Archway & 24/7 Security at Turkayamjal',
        alt: 'Golden Leaf gated entrance arch at Turkayamjal Bongloor ORR Exit 12 Hyderabad',
      },
      {
        src: BRAND_ASSETS.goldenLeafVillas,
        caption: 'Ready-to-Move 3 & 4 BHK Duplex & Triplex Villa Elevation',
        alt: 'Golden Leaf duplex and triplex luxury villas in Turkayamjal Hyderabad',
      },
      {
        src: BRAND_ASSETS.goldenLeafPlanEast,
        caption: 'Type 01 — Duplex East Facing Villa Floor Plan (165 Sq.Yd)',
        alt: 'Golden Leaf Type 01 Duplex East Facing 165 Sq.Yd villa floor plan',
      },
      {
        src: BRAND_ASSETS.goldenLeafPlanWest,
        caption: 'Type 04 — Triplex West Facing Villa Floor Plan with Home Theater',
        alt: 'Golden Leaf Type 04 Triplex West Facing villa floor plan',
      },
    ],
    summary:
      'Golden Leaf is a 45+ acre gated villa community by APR Group in Turkayamjal, near Bongloor Junction and ORR Exit 12, offering 548+ ready-to-move G+2 duplex (165 sq.yd, 3 BHK) and triplex (180 sq.yd, 4 BHK) villas with HMDA & TS RERA (P02400006219) approvals from ₹1.42 Cr* onwards.',
    overviewParagraphs: [
      'Golden Leaf is a gated villa community by APR Group in Turkayamjal, Hyderabad, near Bongloor Junction and ORR Exit 12. Spread across 45+ acres, it offers 548+ duplex and triplex villas (G+2): 3 BHK duplex villas on 165 sq yd plots and 4 BHK triplex villas on 180 sq yd plots, in East and West facing options. The project is TS RERA registered (RERA No: P02400006219) and HMDA approved.',
      'Residents get a fully loaded clubhouse with a swimming pool, gym, banquet hall and sports courts, along with 30 ft and 40 ft wide internal roads, CCTV surveillance and 24-hour security.',
      'Villas start from ₹1.42 Cr*. SGD Prime Properties can share detailed floor plans, confirm current ready-to-move availability, and arrange a private site visit to Turkayamjal.',
    ],
    highlights: [
      '45+ Acres gated community with 548+ Ready-to-Move G+2 3 & 4 BHK Duplex & Triplex Villas',
      'Villa plot sizes: 165 Sq. Yards (3 BHK Duplex) & 180 Sq. Yards (4 BHK Triplex) in East & West facings',
      'HMDA Approved layout & TS RERA Registered (P02400006219)',
      'Fully loaded clubhouse, swimming pool, gym, banquet hall, basketball court, skating rink & 30–40 ft wide roads',
    ],
    highlightCards: [
      { title: '45+ Acres, 548+ Villas', detail: 'Gated ready-to-move villa township near ORR Exit 12', icon: 'area' },
      { title: '3 & 4 BHK Villas', detail: 'G+2 duplex and triplex villas', icon: 'clubhouse' },
      { title: 'TS RERA Registered', detail: 'RERA No: P02400006219', icon: 'rera' },
      { title: 'HMDA Approved', detail: 'HMDA approved layout', icon: 'approval' },
      { title: 'Villa Plot Sizes', detail: '165 Sq. Yards (3 BHK Duplex) & 180 Sq. Yards (4 BHK Triplex)', icon: 'sizes' },
      { title: 'East & West Facing', detail: 'Villas available in East and West facing options', icon: 'facing' },
      { title: 'Wide Internal Roads', detail: '30 ft and 40 ft wide roads', icon: 'roads' },
      { title: 'Starting Price', detail: '₹1.42 Cr* onwards (Ready to Move)', icon: 'price' },
    ],
    specifications: [
      { label: 'Developer', value: 'APR Group' },
      { label: 'Total Area', value: '45+ Acres' },
      { label: 'Approval Authority', value: 'HMDA Approved & TS RERA Registered' },
      { label: 'Layout / RERA Number', value: 'P02400006219' },
      { label: 'Property Type', value: 'Villas' },
      { label: 'Location', value: 'Turkayamjal, Bongloor, ORR Exit 12, Hyderabad' },
      { label: 'Status', value: 'Ready to Move' },
      { label: 'Built-Up Area', value: '1,775 – 3,285 sq.ft' },
      { label: 'Plot Area', value: '150 – 200 sq.yd' },
      { label: 'Total Units', value: '548+ Duplex & Triplex Villas (G+2)' },
      { label: 'Configurations', value: '3 BHK & 4 BHK' },
      { label: 'Plot Sizes', value: '165 Sq. Yards (Duplex, 3 BHK) & 180 Sq. Yards (Triplex, 4 BHK)' },
      { label: 'Facings', value: 'East & West' },
      { label: 'Structure', value: 'RCC framed structure, M20 concrete, TMT ISI steel' },
      { label: 'Walls', value: '9 inch external and 4 inch internal red brick walls' },
      { label: 'Flooring', value: 'Vitrified tiles in all rooms, anti-skid tiles in toilets and balconies' },
      { label: 'Doors & Windows', value: 'Teak wood main and internal doors, UPVC windows with mosquito mesh' },
      { label: 'Electrical', value: 'Concealed copper wiring, 3-phase supply with 5 KW per unit' },
      { label: 'Water Supply', value: 'Borewell water via hydro pneumatic pumps, HMWSSB line provision' },
      { label: 'Connectivity', value: 'Near ORR Exit 12 (Bongloor Junction)' },
    ],
    amenities: [
      'Fully Loaded Clubhouse',
      'Swimming Pool',
      'Gymnasium',
      'Banquet Hall',
      'Basketball Court',
      'Skating Rink',
      'Sports Courts',
      'Power Backup in Common Areas',
      'Solar Fencing',
      '30 ft & 40 ft Wide Internal Roads',
      'CCTV Surveillance & 24-Hour Security',
    ],
    connectivity: [
      { landmark: 'KB School', time: '2 km' },
      { landmark: 'ORR Exit 12', time: '5 km' },
      { landmark: 'TCS Adibatla', time: '10 km' },
      { landmark: 'Airport', time: '25 Km' },
    ],
    neighbourhood: [
      { landmark: 'KB School', distance: '2 km', category: 'Education' },
      { landmark: 'AVS Multi Speciality Hospital', distance: '3 km', category: 'Healthcare' },
      { landmark: 'Sloka International School', distance: '3 km', category: 'Education' },
      { landmark: 'Indus Valley International School', distance: '5 km', category: 'Education' },
      { landmark: 'ORR Exit 12', distance: '5 km', category: 'Transport' },
      { landmark: 'TCS Adibatla', distance: '10 km', category: 'Workplaces' },
      { landmark: 'Wonderla', distance: '12 km', category: 'Entertainment' },
      { landmark: 'LB Nagar Metro Station', distance: '14 km', category: 'Transport' },
      { landmark: 'Foxconn Company', distance: '16 km', category: 'Workplaces' },
      { landmark: 'Future City', distance: '19 Kms', category: 'Transport' },
      { landmark: 'Airport', distance: '25 Km', category: 'Transport' },
    ],
    mapQuery: "APR Praveen's Golden Leaf, Turkayamjal, Bongloor, ORR Exit 12, Hyderabad, Telangana",
    extraCharges: [],
    targetKeyword: 'Luxury Gated Community Plots near ORR Exit 12',
  },
  {
    id: 'serene-patancheru',
    slug: 'serene-villas-chitkul-patancheru',
    name: 'Serene',
    subtitle: '31-Acre Gated 3 & 4 BHK Duplex & Triplex Villas in Chitkul, Patancheru',
    category: 'Villas',
    status: 'Under Construction',
    developer: 'APR Group',
    location: 'Chitkul, Patancheru, Hyderabad',
    corridor: 'West Hyderabad',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved Layout',
    reraNumber: 'TS RERA: P01100009653',
    bankLoan: 'Approved Bank Loans Available',
    basicPrice: 0,
    priceDisplay: '₹1.44 Cr*',
    priceUnitLabel: 'Onwards',
    totalArea: '31 Acres',
    totalUnits: '489 Duplex & Triplex Villas',
    plotSizes: '150 to 220 Sq. Yards · 3 & 4 BHK Villas',
    roadWidths: '30 ft and 40 ft wide internal roads',
    heroImage: BRAND_ASSETS.sereneVillas,
    galleryImages: [
      {
        src: BRAND_ASSETS.sereneVillas,
        caption: 'Serene by APR Group — Contemporary 3 & 4 BHK Duplex & Triplex Villas in Chitkul',
        alt: 'Serene duplex and triplex villas exterior elevation in Chitkul Patancheru Hyderabad',
      },
      {
        src: BRAND_ASSETS.sereneKidsPlay,
        caption: "Dedicated Children's Play Park & Landscaped Family Recreation Zone",
        alt: 'Children play area at Serene villas Chitkul Patancheru',
      },
      {
        src: BRAND_ASSETS.sereneWalkingTrack,
        caption: 'Lush Tree-Lined Walking & Cycling Tracks across the 31-Acre Enclave',
        alt: 'Walking and cycling tracks at Serene gated community Patancheru',
      },
      {
        src: BRAND_ASSETS.serenePickleball,
        caption: 'Outdoor Pickle Ball, Basketball, Badminton & Box Cricket Sports Zone',
        alt: 'Pickle ball and sports court at Serene villas Chitkul Hyderabad',
      },
      {
        src: BRAND_ASSETS.serenePool,
        caption: "Clubhouse Main Swimming Pool & Kid's Pool Deck",
        alt: 'Swimming pool and clubhouse amenities at Serene Patancheru Hyderabad',
      },
    ],
    summary:
      'Serene by APR Group brings 489 duplex and triplex villas to Chitkul, near Patancheru, Hyderabad across a 31-acre HMDA approved and TS RERA registered (P01100009653) gated community offering 3 BHK and 4 BHK homes in East and West facings from ₹1.44 Cr* Onwards.',
    overviewParagraphs: [
      'Serene by APR Group brings 489 duplex and triplex villas to Chitkul, near Patancheru, Hyderabad. The 31-acre gated community offers 3 BHK and 4 BHK homes in East and West facings, with prices starting at ₹1.44+ Cr.',
      "Inside, you get a clubhouse with a main pool and kid's pool, walking and cycling tracks, and courts for pickle ball, basketball and badminton, along with box cricket. The Mumbai highway is very close, and the Patancheru bus depot is about 5 minutes by car. The project is TS RERA registered (P01100009653) and HMDA approved.",
      "SGD Prime Properties can share Serene's floor plans (including 165 Sq. Yards East and West Facing layouts), confirm which villas are available now, and set up a private visit to the Chitkul site.",
    ],
    highlights: [
      '31 Acres, 489 Villas — Gated duplex and triplex 3 & 4 BHK villa community by APR Group',
      'HMDA Approved layout & TS RERA Registered (P01100009653)',
      'Villa plot sizes from 150 to 220 Sq. Yards in East & West facing options on 30 ft & 40 ft roads',
      "Clubhouse with main pool, kid's pool, walking & cycling tracks, pickle ball, basketball, badminton & box cricket",
    ],
    highlightCards: [
      { title: '31 Acres, 489 Villas', detail: 'Gated duplex and triplex villa community', icon: 'area' },
      { title: '3 & 4 BHK Villas', detail: 'Duplex and triplex villas', icon: 'sizes' },
      { title: 'TS RERA Registered', detail: 'RERA No: P01100009653', icon: 'rera' },
      { title: 'HMDA Approved', detail: 'HMDA approved layout', icon: 'approval' },
      { title: 'Villa Plot Sizes', detail: '150 to 220 Sq. Yards as per master plan', icon: 'price' },
      { title: 'East & West Facing', detail: 'Villas available in East and West facing options', icon: 'facing' },
      { title: 'Wide Internal Roads', detail: '30 ft and 40 ft wide roads', icon: 'roads' },
      { title: 'Clubhouse & Pools', detail: "Clubhouse, main pool and kid's pool", icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Developer', value: 'APR Group' },
      { label: 'Total Area', value: '31 Acres' },
      { label: 'Total Units', value: '489 Duplex & Triplex Villas' },
      { label: 'Property Type', value: '3 & 4 BHK Duplex & Triplex Villas' },
      { label: 'Villa Plot Sizes', value: '150 to 220 Sq. Yards (incl. 165 Sq.Yd East & West Plans)' },
      { label: 'Facing Options', value: 'East & West Facing' },
      { label: 'Internal Roads', value: '30 ft and 40 ft wide roads' },
      { label: 'Approval Authority', value: 'HMDA Approved' },
      { label: 'TS RERA Registration', value: 'P01100009653' },
      { label: 'Location', value: 'Chitkul, Patancheru, Hyderabad' },
      { label: 'Status', value: 'Under Construction' },
    ],
    amenities: [
      'Clubhouse',
      'Main Pool',
      "Kid's Pool",
      'Walking Track',
      'Cycling Track',
      'Pickle Ball Court',
      'Basketball Court',
      'Badminton Court',
      'Box Cricket',
      "Children's Play Area",
      '30 ft & 40 ft Wide Internal Roads',
      '24/7 Gated Security',
    ],
    connectivity: [
      { landmark: 'DSR Hospitals', time: '1 Km' },
      { landmark: 'NH 65 Mumbai Highway', time: '2 Km' },
      { landmark: 'ORR Exit 3', time: '3 Km' },
      { landmark: 'Gachibowli', time: '30 min' },
    ],
    neighbourhood: [
      { landmark: 'DSR Hospitals', distance: '1 Km', category: 'Healthcare' },
      { landmark: 'Sri Advaita School', distance: '2 Km', category: 'Education' },
      { landmark: 'NH 65 Mumbai Highway', distance: '2 Km', category: 'Transport' },
      { landmark: 'TSB Cricket Academy', distance: '3 Km', category: 'Education' },
      { landmark: 'Ram Reddy Memorial Hospital', distance: '3 Km', category: 'Healthcare' },
      { landmark: 'ORR Exit 3', distance: '3 Km', category: 'Transport' },
      { landmark: 'Candidus International School', distance: '6 Km', category: 'Education' },
      { landmark: 'Gitam University', distance: '10 Km', category: 'Education' },
      { landmark: 'PRK Hospital', distance: '14 Km', category: 'Healthcare' },
      { landmark: 'Gachibowli', distance: '30 min', category: 'Transport' },
      { landmark: 'Mindspace', distance: '35 min', category: 'Transport' },
    ],
    mapQuery: "APR Praveen's Serene, Chitkul Rd, Patancheru, Hyderabad, Telangana",
    extraCharges: [],
    targetKeyword: 'Villas in Patancheru Hyderabad',
  },
  {
    id: 'higheria-patancheru',
    slug: 'higheria-apartments-apr-nagar-patancheru',
    name: 'Higheria',
    subtitle: 'Ready-to-Move 2 & 3 BHK High-Rise Apartments in APR Nagar, Patancheru',
    category: 'High-Rise Apartments',
    status: 'Ready to Move',
    developer: 'APR Group',
    location: 'APR Nagar, Patancheru, Hyderabad',
    corridor: 'West Hyderabad',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved High-Rise Community',
    reraNumber: 'TG RERA: P01100003535',
    bankLoan: 'Approved Bank Loans Available',
    basicPrice: 0,
    priceDisplay: '₹67 Lakh*',
    priceUnitLabel: 'onwards',
    totalArea: '7 Acres',
    totalUnits: '730 Apartments · 6 Towers (C + G + 10)',
    plotSizes: '2 BHK (1,150–1,280 Sq.Ft) · 3 BHK (1,475–1,710 Sq.Ft)',
    roadWidths: 'Gated 7-Acre Community with Podium Parks',
    heroImage: BRAND_ASSETS.corridorAi,
    galleryImages: [
      {
        src: BRAND_ASSETS.corridorAi,
        caption: 'Higheria — 6 Modern High-Rise Towers across 7 Acres in APR Nagar',
        alt: 'Higheria ready to move apartments APR Nagar Patancheru Hyderabad',
      },
      {
        src: BRAND_ASSETS.clubhouseAi,
        caption: 'Clubhouse, Swimming Pool & Landscaped Open Lawns',
        alt: 'Higheria Patancheru gated apartment amenities',
      },
      {
        src: BRAND_ASSETS.vipLoungeAi,
        caption: 'Grand Entrance Lobby & Indoor Resident Lounge',
        alt: 'Higheria luxury resident lounge Hyderabad',
      },
    ],
    summary:
      'Spanning 7 acres in APR Nagar, Patancheru, Higheria delivers 730 ready-to-move 2 & 3 BHK high-rise apartments across 6 towers (C + G + 10 floors) from 1,150 to 1,710 Sq. Ft., HMDA & TG RERA (P01100003535) approved starting at ₹67 Lakh*.',
    overviewParagraphs: [
      'Higheria at APR Nagar, Patancheru is a 7-acre ready-to-move high-rise residential community featuring 730 spacious 2 & 3 BHK apartments distributed across 6 well-ventilated C + G + 10 floor towers.',
      'With HMDA approval and TG RERA registration (P01100003535), 2 BHK homes range from 1,150 to 1,280 Sq. Ft. and 3 BHK homes span 1,475 to 1,710 Sq. Ft., priced attractively from ₹67 Lakh*.',
    ],
    highlights: [
      '7 Acres gated community · 730 Ready-to-Move Apartments across 6 Towers (C + G + 10)',
      '2 BHK (1,150 – 1,280 Sq. Ft.) & 3 BHK (1,475 – 1,710 Sq. Ft.)',
      'HMDA Approved & TG RERA Registered (P01100003535)',
      'Immediate occupancy in APR Nagar, Patancheru near ORR Exit 3',
    ],
    highlightCards: [
      { title: '7 Acres, 730 Units', detail: '6 Towers (C + G + 10 Floors)', icon: 'area' },
      { title: 'Ready to Move', detail: 'Zero GST · Immediate Handover', icon: 'approval' },
      { title: 'TG RERA Approved', detail: 'RERA No: P01100003535', icon: 'rera' },
      { title: '2 & 3 BHK Homes', detail: '1,150 – 1,710 Sq. Ft.', icon: 'sizes' },
      { title: 'Starting Price', detail: '₹67 Lakh*', icon: 'price' },
      { title: 'Full Clubhouse', detail: 'Pool, Gym & Indoor Sports', icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Property Type', value: 'High-Rise Apartments (2 & 3 BHK)' },
      { label: 'Total Area', value: '7 Acres (730 Units · 6 Towers)' },
      { label: 'Elevation', value: 'Cellar + Ground + 10 Floors' },
      { label: 'Approval Authority', value: 'HMDA' },
      { label: 'TG RERA Registration', value: 'P01100003535' },
      { label: 'Size Range', value: '2 BHK: 1,150–1,280 · 3 BHK: 1,475–1,710 Sq. Ft.' },
      { label: 'Location', value: 'APR Nagar, Patancheru, Hyderabad' },
      { label: 'Status', value: 'Ready to Move' },
    ],
    amenities: [
      'Resident Clubhouse & Banquet Hall',
      'Swimming Pool & Fitness Center',
      'Children’s Play Area & Walking Track',
      '100% Power Backup for Common Areas & Lifts',
      'Covered Cellar Parking & EV Points',
      '24/7 CCTV Surveillance & Gated Entry',
    ],
    connectivity: [
      { landmark: 'Patancheru ORR Exit 3', time: '6 Mins' },
      { landmark: 'BHEL Township', time: '12 Mins' },
      { landmark: 'Miyapur Metro Station', time: '20 Mins' },
      { landmark: 'Financial District', time: '25 Mins' },
    ],
    neighbourhood: [
      { landmark: 'ORR Exit 3 (Patancheru)', distance: '6 mins', category: 'Transport' },
      { landmark: 'Miyapur Metro Station', distance: '20 mins', category: 'Transport' },
      { landmark: 'BHEL & Patancheru Industrial Belt', distance: '10 mins', category: 'Workplaces' },
      { landmark: 'Financial District & Gachibowli', distance: '25 mins', category: 'Workplaces' },
      { landmark: 'GITAM University & International Schools', distance: '12 mins', category: 'Education' },
    ],
    mapQuery: 'APR Nagar, Patancheru, Hyderabad, Telangana',
    extraCharges: [],
    targetKeyword: 'High-Rise Apartments in Patancheru Hyderabad',
  },
  {
    id: 'eterno-kollur',
    slug: 'eterno-triplex-villas-patighanpur-kollur',
    name: 'Eterno',
    subtitle: 'Ultra-Luxury Ready-to-Move 4 BHK Triplex Villas in Patighanpur, Kollur',
    category: 'Villas',
    status: 'Ready to Move',
    developer: 'APR Group',
    location: 'Patighanpur, Kollur, Hyderabad',
    corridor: 'West Hyderabad',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved Ultra-Luxury Villas',
    reraNumber: 'TG RERA: P01100006126',
    bankLoan: 'Approved Bank Loans Available',
    basicPrice: 0,
    priceDisplay: '₹3.4 Cr*',
    priceUnitLabel: 'onwards',
    totalArea: '10 Acres',
    totalUnits: '112 Triplex Villas (4 BHK, G+2)',
    plotSizes: '222 – 266 Sq. Yards · 3,408 – 3,860 Sq. Ft.',
    roadWidths: 'Wide Boutique Gated Villa Boulevards',
    heroImage: BRAND_ASSETS.heroAi,
    galleryImages: [
      {
        src: BRAND_ASSETS.heroAi,
        caption: 'Eterno — Exclusive 112 Triplex Villas in Patighanpur, Kollur',
        alt: 'Eterno ready to move luxury triplex villas Patighanpur Kollur Hyderabad',
      },
      {
        src: BRAND_ASSETS.villaAi,
        caption: '4 BHK G+2 Triplex Residences with Private Lift & Home Theatre',
        alt: '4 BHK triplex villa elevation at Eterno Kollur',
      },
      {
        src: BRAND_ASSETS.vipLoungeAi,
        caption: 'Bespoke Clubhouse Lounge & Wellness Facilities',
        alt: 'Eterno luxury clubhouse interior Hyderabad',
      },
    ],
    summary:
      'An exclusive low-density 10-acre enclave of just 112 ready-to-move 4 BHK G+2 Triplex Villas (3,408 – 3,860 Sq. Ft. on 222 – 266 Sq. Yard plots) with private lift, home theatre & puja space at Patighanpur, Kollur — TG RERA P01100006126, from ₹3.4 Cr*.',
    overviewParagraphs: [
      'Eterno is a boutique 10-acre ready-to-move ultra-luxury villa sanctuary in Patighanpur near Kollur ORR Exit 2, featuring only 112 bespoke 4 BHK G+2 Triplex Villas.',
      'Spanning 3,408 to 3,860 Sq. Ft. on generous 222 to 266 Sq. Yard plots, every residence includes a private elevator provision, dedicated home theatre room, puja space, and double-height living aesthetics—fully HMDA & TG RERA (P01100006126) approved.',
    ],
    highlights: [
      'Boutique 10 Acres · Only 112 Ready-to-Move 4 BHK Triplex Villas (G+2)',
      '3,408 – 3,860 Sq. Ft. built-up area on 222 – 266 Sq. Yard plots',
      'Private Lift, Dedicated Home Theatre & Puja Room in every villa',
      'HMDA & TG RERA Approved (P01100006126) minutes from Kollur ORR Exit 2',
    ],
    highlightCards: [
      { title: '10 Acres, 112 Villas', detail: 'Low-Density Triplex Sanctuary', icon: 'area' },
      { title: 'Ready to Move', detail: '4 BHK G+2 Triplex Residences', icon: 'approval' },
      { title: 'TG RERA Approved', detail: 'RERA No: P01100006126', icon: 'rera' },
      { title: 'Expansive Living', detail: '3,408 – 3,860 Sq. Ft. · 222–266 Sq.Yd', icon: 'sizes' },
      { title: 'Price', detail: '₹3.4 Cr*', icon: 'price' },
      { title: 'Private Luxury', detail: 'Private Lift & Home Theatre Space', icon: 'clubhouse' },
    ],
    specifications: [
      { label: 'Property Type', value: '4 BHK Triplex Villas (G+2)' },
      { label: 'Total Area', value: '10 Acres (112 Villas)' },
      { label: 'Approval Authority', value: 'HMDA' },
      { label: 'TG RERA Registration', value: 'P01100006126' },
      { label: 'Plot Area', value: '222 – 266 Sq. Yards' },
      { label: 'Built-Up Area', value: '3,408 – 3,860 Sq. Ft.' },
      { label: 'Location', value: 'Patighanpur, Kollur, Hyderabad' },
      { label: 'Status', value: 'Ready to Move' },
    ],
    amenities: [
      'Private Lift Provision & Home Theatre Space',
      'Exclusive Luxury Resident Clubhouse',
      'Temperature-Controlled Pool & Gym',
      'Landscaped Zen Gardens & Jogging Loop',
      'Underground Power, Fibre & Water Grid',
      '24/7 Tiered Biometric & CCTV Security',
    ],
    connectivity: [
      { landmark: 'Kollur ORR Exit 2', time: '5 Mins' },
      { landmark: 'Neopolis Kokapet SEZ', time: '14 Mins' },
      { landmark: 'Financial District & Wipro Circle', time: '18 Mins' },
      { landmark: 'Gaudium International School', time: '6 Mins' },
    ],
    neighbourhood: [
      { landmark: 'Kollur ORR Exit 2', distance: '5 mins', category: 'Transport' },
      { landmark: 'Neopolis Kokapet & Financial District', distance: '15 mins', category: 'Workplaces' },
      { landmark: 'Gachibowli IT Corridor', distance: '20 mins', category: 'Workplaces' },
      { landmark: 'The Gaudium & Birla Open Minds Schools', distance: '6 mins', category: 'Education' },
      { landmark: 'Samashti International School', distance: '8 mins', category: 'Education' },
    ],
    mapQuery: 'Patighanpur, Kollur, Hyderabad, Telangana',
    extraCharges: [],
    targetKeyword: 'Luxury Triplex Villas in Kollur Hyderabad',
  },
  {
    id: 'hillside-bachupally',
    slug: 'hillside-triplex-villas-bachupally',
    name: 'Hillside',
    subtitle: 'Ready-to-Move 4 BHK G+2 Triplex Villas in Bachupally, Hyderabad',
    category: 'Villas',
    status: 'Ready to Move',
    developer: 'APR Group',
    location: 'Bachupally, Hyderabad',
    corridor: 'West Hyderabad',
    approvalAuthority: 'HMDA',
    approvalCode: 'HMDA Approved Gated Triplex Villas',
    reraNumber: 'TG RERA: P02200005506',
    bankLoan: 'Approved Bank Loans Available',
    basicPrice: 0,
    priceDisplay: '₹3.6 Cr*',
    priceUnitLabel: 'onwards',
    totalArea: '16+ Acres',
    totalUnits: '176 Triplex Villas (4 BHK, G+2)',
    plotSizes: '200 – 266.66 Sq. Yards · 3,075 – 3,865 Sq. Ft.',
    roadWidths: 'Grand Landscaped Villa Promenades',
    heroImage: BRAND_ASSETS.clubhouseAi,
    galleryImages: [
      {
        src: BRAND_ASSETS.clubhouseAi,
        caption: 'Hillside — 16+ Acre Ready-to-Move 4 BHK Triplex Villa Community',
        alt: 'Hillside ready to move 4 BHK villas Bachupally Hyderabad',
      },
      {
        src: BRAND_ASSETS.villaAi,
        caption: 'Contemporary 4 BHK G+2 Architectural Villas (3,075 – 3,865 Sq. Ft.)',
        alt: 'Luxury villas in Bachupally Hyderabad',
      },
      {
        src: BRAND_ASSETS.twilightPromenadeAi,
        caption: 'Evening Landscaped Boulevard & Grand Gated Entrance',
        alt: 'Bachupally gated villa avenue at twilight',
      },
    ],
    summary:
      'Set across 16+ scenic acres in Bachupally, Hillside presents 176 ready-to-move 4 BHK G+2 Triplex Villas (3,075 – 3,865 Sq. Ft. on 200 – 266.66 Sq. Yard plots) with HMDA & TG RERA (P02200005506) approvals, priced at ₹3.6 Cr*.',
    overviewParagraphs: [
      'Hillside is a prestigious 16+ acre ready-to-move villa enclave in Bachupally, Hyderabad, featuring 176 expansive 4 BHK G+2 Triplex Villas spanning 3,075 to 3,865 Sq. Ft. on 200 to 266.66 Sq. Yard plots.',
      'Fully approved by HMDA and registered under TG RERA (P02200005506), Hillside pairs serene elevated greenery with effortless 10–18 minute commutes to Miyapur Metro, ORR, and Hitech City.',
    ],
    highlights: [
      '16+ Acres scenic gated enclave · 176 Ready-to-Move 4 BHK G+2 Triplex Villas',
      'Plot sizes 200 – 266.66 Sq. Yards · Built-up area 3,075 – 3,865 Sq. Ft.',
      'HMDA Approved & TG RERA Registered (P02200005506)',
      'Prime Bachupally school & ORR hub with immediate handover',
    ],
    highlightCards: [
      { title: '16+ Acres Enclave', detail: '176 Triplex 4 BHK Villas', icon: 'area' },
      { title: 'Ready to Move', detail: 'Immediate Luxury Possession', icon: 'approval' },
      { title: 'TG RERA Approved', detail: 'RERA No: P02200005506', icon: 'rera' },
      { title: 'Generous Scale', detail: '3,075 – 3,865 Sq. Ft. · 200–267 Sq.Yd', icon: 'sizes' },
      { title: 'Price', detail: '₹3.6 Cr*', icon: 'price' },
      { title: 'Prime Bachupally', detail: 'Minutes to ORR & Miyapur Metro', icon: 'roads' },
    ],
    specifications: [
      { label: 'Property Type', value: '4 BHK Triplex Villas (G+2)' },
      { label: 'Total Area', value: '16+ Acres (176 Villas)' },
      { label: 'Approval Authority', value: 'HMDA' },
      { label: 'TG RERA Registration', value: 'P02200005506' },
      { label: 'Plot Area', value: '200 – 266.66 Sq. Yards' },
      { label: 'Built-Up Area', value: '3,075 – 3,865 Sq. Ft.' },
      { label: 'Location', value: 'Bachupally, Hyderabad' },
      { label: 'Status', value: 'Ready to Move' },
    ],
    amenities: [
      'Signature Multi-Storey Clubhouse & Spa',
      'Resort Swimming Pool & Sun Deck',
      'Tennis, Basketball & Indoor Badminton Courts',
      'Elevated Park Trails & Meditation Deck',
      '100% Power Backup & Underground Services',
      '24/7 Perimeter Security & Access Control',
    ],
    connectivity: [
      { landmark: 'Outer Ring Road (ORR)', time: '6 Mins' },
      { landmark: 'Miyapur Metro Station', time: '10 Mins' },
      { landmark: 'Hitech City IT Hub', time: '18 Mins' },
      { landmark: 'Oakridge & Silver Oaks Schools', time: '5 Mins' },
    ],
    neighbourhood: [
      { landmark: 'Outer Ring Road (ORR)', distance: '6 mins', category: 'Transport' },
      { landmark: 'Miyapur Metro Station', distance: '10 mins', category: 'Transport' },
      { landmark: 'Hitech City & HITEC Corridor', distance: '18 mins', category: 'Workplaces' },
      { landmark: "Dr. Reddy's & Bachupally Pharma Hub", distance: '5 mins', category: 'Workplaces' },
      { landmark: 'Silver Oaks & Kennedy High Global School', distance: '5 mins', category: 'Education' },
      { landmark: 'Myron Mall & Retail Hub', distance: '6 mins', category: 'Entertainment' },
    ],
    mapQuery: 'Bachupally, Hyderabad, Telangana',
    extraCharges: [],
    targetKeyword: 'Luxury Triplex Villas in Bachupally Hyderabad',
  },
];

/**
 * Complete 10-project Hyderabad portfolio (4 SGD Open Plots + 6 Villas, High-Rise & Commercial Spaces)
 */
export const ALL_PROJECTS: ProjectVenture[] = [...PROJECTS, ...EXTENDED_PORTFOLIO];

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
