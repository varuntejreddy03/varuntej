// Complete directory of live websites & web apps shipped for paying clients across 4 countries.
export const industries = [
  'Food & Hospitality',
  'Interiors & Architecture',
  'Technology',
  'Health & Wellness',
  'Logistics & Trade',
  'Travel & Events',
  'Professional Services',
  'Marketing & Media',
  'Build, Home & Retail',
  'Education & Careers',
] as const;

export type Industry = (typeof industries)[number];

export type ShippedSite = {
  name: string;
  industry: Industry;
  summary: string;
  location?: string;
  url?: string;
  image?: string;
};

export const shippedSites: ShippedSite[] = [
  {
    name: 'FlyMeds',
    industry: 'Health & Wellness',
    summary: 'Online pharmacy storefront for 5,200+ medicines',
    location: 'Hyderabad',
    url: 'https://flymeds.in',
    image: '/previews/flymeds-desktop.jpg',
  },
  {
    name: 'Drive Shine',
    industry: 'Professional Services',
    summary: 'Car inspection website and offline Android tool',
    location: 'Hyderabad',
    url: 'https://www.driveshine.co.in',
    image: '/previews/driveshine-desktop.jpg',
  },
  {
    name: 'Novasitara',
    industry: 'Technology',
    summary: 'SAP & Vistex consulting website and admin portal',
    url: 'https://novasitara.com',
    image: '/previews/novasitara-desktop.jpg',
  },
  {
    name: 'Rajamahendravaram Palavu Centre',
    industry: 'Food & Hospitality',
    summary: 'Direct restaurant ordering and live kitchen admin',
    location: 'Hyderabad',
    url: 'https://rjmpalavucentre.com',
    image: '/previews/palavu-desktop.jpg',
  },
  {
    name: 'Brent Street Pizza',
    industry: 'Food & Hospitality',
    summary: 'Direct online pickup & delivery ordering website',
    location: 'Tasmania, AU',
    url: 'https://brentstreetpizza.com.au',
    image: '/previews/brentstreet-desktop.jpg',
  },
  {
    name: 'Story Online',
    industry: 'Build, Home & Retail',
    summary: 'Direct-to-customer online clothing store',
    url: 'https://storyonline.in',
    image: '/previews/storyonline-desktop.jpg',
  },
  {
    name: 'TelicomLink',
    industry: 'Technology',
    summary: 'Data center & network engineering website',
    url: 'https://telicomlink.com',
    image: '/previews/telicomlink-desktop.jpg',
  },
  {
    name: 'Aikya Spaces',
    industry: 'Interiors & Architecture',
    summary: 'Custom residential & retail interior studio',
    location: 'Bangalore',
    url: 'https://aikyaspaces.com',
    image: '/previews/aikyaspaces-desktop.jpg',
  },
  {
    name: 'The Market Titans',
    industry: 'Professional Services',
    summary: 'Markets, finance & BPO consulting website',
    url: 'https://themarkettitans.com',
    image: '/previews/markettitans-desktop.jpg',
  },
  {
    name: 'Almacura',
    industry: 'Health & Wellness',
    summary: 'Integrative medicine & healthcare clinic site',
    location: 'Hyderabad',
    url: 'https://www.almacura.in',
    image: '/previews/almacura-desktop.jpg',
  },
  { name: 'KMCE Cricket Portal', industry: 'Education & Careers', summary: 'Live campus tournament & score dashboard', location: 'Hyderabad', url: 'https://kmcecricket.varuntej.online' },
  { name: 'The Grind Cafe', industry: 'Food & Hospitality', summary: 'Multi-location specialty cafe website', url: 'https://thegrindcafe.in' },
  { name: 'Navvam Spices', industry: 'Food & Hospitality', summary: 'Spice & masala manufacturer website', location: 'Medak, Telangana', url: 'https://navvamspices.com' },
  { name: 'Aditya Packers and Movers', industry: 'Logistics & Trade', summary: 'Packing, moving & relocation service site', location: 'Rajahmundry' },
  { name: 'Santosh Global HSE Academy', industry: 'Education & Careers', summary: 'Health, safety & environment training portal' },
  { name: 'Kakinada Car Travels', industry: 'Travel & Events', summary: 'Car rentals & outstation booking website', location: 'Kakinada', url: 'https://sriprakashcartravelskakinada.com' },
  { name: 'Sri Thrayi Facility', industry: 'Professional Services', summary: 'Facility management services website', location: 'Hyderabad', url: 'https://srithrayifacility.com' },
  { name: 'Zionledusa', industry: 'Build, Home & Retail', summary: 'LED lighting storefront with full product catalogue', location: 'USA', url: 'https://zionledusa.com' },
  { name: 'Elamus Pharmaceuticals', industry: 'Health & Wellness', summary: 'Pharmaceutical product catalog website' },
  { name: 'KS Projects', industry: 'Build, Home & Retail', summary: 'Epoxy flooring & waterproofing business site', location: 'Hyderabad' },
  { name: 'Epson Inkpad Service', industry: 'Professional Services', summary: 'Printer repair & service booking site', url: 'https://epsoninkpadservice.com' },
  { name: 'SAHAYA', industry: 'Health & Wellness', summary: 'Family & elder care service website', url: 'https://sahaya.care' },
  { name: 'Jemima Invisible Grills', industry: 'Build, Home & Retail', summary: 'Invisible grills & safety nets website', url: 'https://www.jemimasafetynets.in' },
  { name: 'Dee-Art', industry: 'Interiors & Architecture', summary: 'Modular kitchens & interiors website', location: 'Gachibowli, Hyderabad' },
  { name: 'ASRA Vedha', industry: 'Health & Wellness', summary: 'Herbal wellness storefront' },
  { name: 'MonkFit', industry: 'Health & Wellness', summary: 'Fitness & coaching website', location: 'Vizag', url: 'https://monkfit.in' },
  { name: 'Smiley Events', industry: 'Travel & Events', summary: 'Event planning & decor showcase' },
  { name: 'Vizag Tours and Travels', industry: 'Travel & Events', summary: 'Tours & travel booking website', location: 'Visakhapatnam' },
  { name: 'Altair Technologies', industry: 'Technology', summary: 'IT & technology services website' },
  { name: 'Infinity Unified Services', industry: 'Professional Services', summary: 'Multi-service business website' },
  { name: 'Kinetix Performance Studio', industry: 'Health & Wellness', summary: 'Athletic performance training studio site' },
  { name: 'GY Software Solutions', industry: 'Technology', summary: 'Software development agency website' },
  { name: 'Bite Connect', industry: 'Food & Hospitality', summary: 'School & office cafeteria catering website', url: 'https://biteconnect.in' },
  { name: 'Joyous Food Factory', industry: 'Food & Hospitality', summary: 'Artisanal chocolate products brand site', url: 'https://joyousfoodfactory.com' },
  { name: '3D Imagines', industry: 'Interiors & Architecture', summary: 'Architectural & industrial 3D scale models', location: 'Hyderabad' },
  { name: 'Onedestiny', industry: 'Travel & Events', summary: 'Event management showcase website' },
  { name: 'Expert Filings', industry: 'Professional Services', summary: 'Tax compliance & business advisory portal', url: 'https://expertfilings.in' },
  { name: 'Sathya Interiors', industry: 'Interiors & Architecture', summary: 'Interior architecture showcase website', url: 'https://www.sathyainteriors.com' },
  { name: 'Intelliforge', industry: 'Technology', summary: 'Technology services website' },
  { name: 'Vintage Times', industry: 'Travel & Events', summary: 'Vintage newspaper photobooth booking site', url: 'https://vintagetimes.in' },
  { name: 'Bear Harbor', industry: 'Logistics & Trade', summary: 'Global sourcing & export trade site', url: 'https://bearharborexports.com' },
  { name: 'VJS Orbit Abroad Consultancy', industry: 'Education & Careers', summary: 'Study abroad & student visa website', url: 'https://vjsorbit.in' },
  { name: 'EarthCore Resources', industry: 'Logistics & Trade', summary: 'Commodities trading company website', url: 'https://earthcore.co.in' },
  { name: 'IT Jobs London', industry: 'Education & Careers', summary: 'UK tech job listings board', url: 'https://itjobslondon.in' },
  { name: 'SBG Photography', industry: 'Marketing & Media', summary: 'Photography & videography portfolio since 1998' },
  { name: 'Fossilsphere Solutions', industry: 'Professional Services', summary: 'Legal advisory & services website' },
  { name: 'Cine Hub', industry: 'Marketing & Media', summary: 'Creative video & reel studio site', url: 'https://cineohub.com' },
  { name: 'GR Shipping Services', industry: 'Logistics & Trade', summary: '24x7 marine shipping service site', location: 'Kakinada' },
  { name: 'Hilforte Elevators', industry: 'Build, Home & Retail', summary: 'Home & commercial elevator product site', url: 'https://hilforte.com' },
  { name: 'Newwave Interiors and Constructions', industry: 'Interiors & Architecture', summary: 'Luxury interiors & construction brand site', location: 'Hyderabad' },
  { name: 'RK Sports Infra', industry: 'Build, Home & Retail', summary: 'Sports turf & court builder website', location: 'Andhra Pradesh', url: 'https://rksportsinfra.com' },
  { name: 'Naati Dosa', industry: 'Food & Hospitality', summary: 'South Indian restaurant showcase' },
  { name: '999tatva Media', industry: 'Marketing & Media', summary: 'Digital marketing & creative agency site', url: 'https://999tatvamedia.com' },
  { name: 'SABP Technologies LLP', industry: 'Technology', summary: 'Corporate IT solutions website', url: 'https://sabptechnologies.com' },
  { name: 'Parall Forensics', industry: 'Professional Services', summary: 'Digital forensics services website', url: 'https://parallforensics.com' },
  { name: 'Prime Boda Services Limited', industry: 'Logistics & Trade', summary: 'UK transport & courier services website', location: 'United Kingdom', url: 'https://primeboda.co.uk' },
  { name: 'Ayrie Software Solutions', industry: 'Technology', summary: 'Salesforce, AI & data consulting website', url: 'https://ayriesoft.com' },
  { name: 'Flow Reach', industry: 'Marketing & Media', summary: 'Performance marketing agency site', location: 'Hyderabad', url: 'https://flowreachsolutions.com' },
  { name: 'Love You Chai', industry: 'Food & Hospitality', summary: 'Chai cafe & franchise brand site', url: 'https://loveyouchai.com' },
  { name: 'Infinite Metric Limited', industry: 'Logistics & Trade', summary: 'UK logistics & multi-step booking portal', location: 'United Kingdom', url: 'https://infinitemetriclogistics.co.uk' },
  { name: 'Sandeep Associates', industry: 'Interiors & Architecture', summary: 'Architecture & studio portfolio', url: 'https://www.sandeepdesignassociates.in' },
];

export const shippedCountries = ['India', 'United Kingdom', 'United States', 'Australia'] as const;

export const industryCounts = industries
  .map((industry) => ({
    industry,
    count: shippedSites.filter((site) => site.industry === industry).length,
  }))
  .filter((entry) => entry.count > 0)
  .sort((a, b) => b.count - a.count);
