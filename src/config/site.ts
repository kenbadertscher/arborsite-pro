export interface ServiceConfig {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
}

export interface CertificationConfig {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  google?: string;
  yelp?: string;
}

export interface BusinessHours {
  weekdays: string;
  saturday: string;
  sunday: string;
  emergency: string;
}

export interface HeroConfig {
  headline: string;
  subheadline: string;
  backgroundImage?: string;
}

export interface SiteConfig {
  companyName: string;
  tagline: string;
  phone: string;
  phoneFormatted: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    full: string;
  };
  serviceArea: string[];
  serviceAreaRegion: string;
  services: ServiceConfig[];
  certifications: CertificationConfig[];
  socialLinks: SocialLinks;
  businessHours: BusinessHours;
  foundedYear: number;
  yearsInBusiness: number;
  navLinks: NavLink[];
  metaDescription: string;
  hero: HeroConfig;
  stats: { label: string; value: string }[];
}

export const defaultSiteConfig: SiteConfig = {
  companyName: "Canopy Tree & Lawn Care",
  tagline: "Expert Tree Care You Can Trust",
  phone: "7812555200",
  phoneFormatted: "(781) 255-5200",
  email: "info@canopytreeandlawn.com",
  address: {
    street: "245 Washington St",
    city: "Stoughton",
    state: "MA",
    zip: "02072",
    full: "245 Washington St, Stoughton, MA 02072",
  },
  serviceAreaRegion: "Greater South Shore, MA",
  serviceArea: [
    "Stoughton",
    "Canton",
    "Braintree",
    "Randolph",
    "Avon",
    "Holbrook",
    "Easton",
    "Sharon",
    "Norwood",
    "Westwood",
    "Milton",
    "Quincy",
    "Brockton",
    "Bridgewater",
  ],
  services: [
    {
      id: "tree-trimming",
      name: "Tree Trimming & Pruning",
      slug: "tree-trimming",
      shortDescription:
        "Professional crown shaping, deadwood removal, and canopy thinning to keep your trees healthy and beautiful.",
      longDescription:
        "Our ISA-certified arborists perform precision pruning to improve structure, promote healthy growth, and enhance the natural beauty of your trees. We remove deadwood, crossed branches, and hazardous limbs using industry-best practices. Regular trimming improves light penetration and air circulation, reducing disease risk while keeping your property safe.",
      icon: "Scissors",
    },
    {
      id: "tree-removal",
      name: "Tree Removal",
      slug: "tree-removal",
      shortDescription:
        "Safe, efficient removal of dead, diseased, or hazardous trees of any size using specialized equipment.",
      longDescription:
        "When a tree poses a safety risk or has reached the end of its life, our team provides safe, efficient removal. We use state-of-the-art rigging systems, cranes, and climbing techniques to remove trees in even the tightest spaces without damaging your property. All debris is chipped and hauled away, leaving your yard clean.",
      icon: "TreeDeciduous",
    },
    {
      id: "stump-grinding",
      name: "Stump Grinding",
      slug: "stump-grinding",
      shortDescription:
        "Complete stump removal below grade using high-powered grinders, eliminating trip hazards and regrowth.",
      longDescription:
        "Don't let an unsightly stump ruin your landscape. Our commercial-grade stump grinders remove stumps 6–12 inches below grade, eliminating trip hazards and preventing new sprouts. We can also grind the surface roots. The resulting wood chips can be used as mulch or hauled away — your choice.",
      icon: "Circle",
    },
    {
      id: "lot-clearing",
      name: "Lot Clearing",
      slug: "lot-clearing",
      shortDescription:
        "Full land clearing for new construction, landscaping projects, or overgrown properties.",
      longDescription:
        "Whether you're preparing land for construction, creating a new lawn, or reclaiming an overgrown property, our lot clearing services handle trees, brush, stumps, and debris of any volume. We work closely with contractors and homeowners to clear on schedule and within budget.",
      icon: "Layers",
    },
    {
      id: "emergency-service",
      name: "Emergency Tree Service",
      slug: "emergency-service",
      shortDescription:
        "24/7 emergency response for storm damage, fallen trees, and urgent hazard removal.",
      longDescription:
        "Storms don't keep business hours — and neither do we. Our emergency response team is available 24 hours a day, 7 days a week to handle fallen trees, hanging limbs, and storm damage. We work quickly and safely to protect your home and restore access. We also work directly with insurance companies to simplify your claim.",
      icon: "AlertTriangle",
    },
    {
      id: "deep-root-fertilization",
      name: "Deep Root Fertilization",
      slug: "deep-root-fertilization",
      shortDescription:
        "Nutrient-rich injection treatments that strengthen root systems and boost long-term tree health.",
      longDescription:
        "Urban soils are often compacted and nutrient-poor, stressing your trees over time. Our deep root fertilization service injects a custom blend of macro and micronutrients directly into the root zone under pressure, bypassing compacted topsoil. Trees treated regularly show improved vigor, richer foliage color, and greater resistance to pests and disease.",
      icon: "Sprout",
    },
  ],
  certifications: [
    {
      id: "isa",
      name: "ISA Certified Arborist",
      subtitle: "International Society of Arboriculture",
      icon: "Award",
    },
    {
      id: "tcia",
      name: "TCIA Accredited",
      subtitle: "Tree Care Industry Association",
      icon: "ShieldCheck",
    },
    {
      id: "licensed",
      name: "Licensed & Insured",
      subtitle: "MA License #A-1247 | $2M Liability",
      icon: "BadgeCheck",
    },
    {
      id: "bbb",
      name: "BBB A+ Rating",
      subtitle: "Better Business Bureau Accredited",
      icon: "Star",
    },
  ],
  socialLinks: {
    facebook: "https://facebook.com/canopytreeandlawn",
    instagram: "https://instagram.com/canopytreeandlawn",
    google: "https://g.page/canopytreeandlawn",
    yelp: "https://yelp.com/biz/canopy-tree-and-lawn-care-stoughton",
  },
  businessHours: {
    weekdays: "Monday – Friday: 7:00 AM – 6:00 PM",
    saturday: "Saturday: 8:00 AM – 4:00 PM",
    sunday: "Sunday: Closed (Emergency Only)",
    emergency: "24/7 Emergency Line Available",
  },
  foundedYear: 2004,
  yearsInBusiness: 22,
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
  metaDescription:
    "ISA Certified Arborist serving Stoughton, Canton, Braintree, and surrounding South Shore communities. Expert tree trimming, removal, stump grinding, and 24/7 emergency services. Free estimates.",
  hero: {
    headline: "Expert Tree Care for the South Shore",
    subheadline:
      "ISA Certified Arborists serving Stoughton and surrounding communities for over 20 years. Licensed, insured, and committed to protecting your property and landscape.",
    backgroundImage: undefined,
  },
  stats: [
    { value: "500+", label: "Trees Removed" },
    { value: "20+", label: "Years Experience" },
    { value: "4.9★", label: "Google Rating" },
    { value: "100%", label: "Satisfaction" },
  ],
};
