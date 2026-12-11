// Page Data for UniMac Appliances Service
// Modernized with Authenticated Copy, Pricing, Testimonials, Full 95-Community Coverage, and Unique Visual Hierarchy
import applianceCoverageLocations from "../../../applianceCoverageLocations.js";

export const seoData = {
  title: "Unimac Washing Machine Repair & Dryer Maintenance Services",
  description: "Trusted Unimac washing machine repair services in Dubai, including maintenance contracts for Unimac washer dryers and laundry machines. Contact us",
  keywords: "unimac washing machine repair in Dubai, Unimac dryer repair in Dubai, Unimac washer dryer repair in Dubai, Unimac maintenance in Dubai, Unimac laundry service in Dubai, Unimac Dubai",
  author: "FAJ Technical Services L.L.C",
  canonical: "https://www.fajservices.ae/services/home-appliances-repair/brands/unimac/",
  robots: "index, follow",
  openGraph: {
    title: "Unimac Washing Machine Repair & Dryer Maintenance Services",
    description: "Trusted Unimac washing machine repair services in Dubai, including maintenance contracts for Unimac washer dryers and laundry machines. Contact us",
    url: "https://www.fajservices.ae/services/home-appliances-repair/brands/unimac/",
    type: "website",
    image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/The-Most-Common-Reasons-for-Appliance-Breakdowns/public",
    siteName: "FAJ Technical Services L.L.C",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unimac Washing Machine Repair & Dryer Maintenance Services",
    description: "Trusted Unimac washing machine repair services in Dubai, including maintenance contracts for Unimac washer dryers and laundry machines. Contact us",
    image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/The-Most-Common-Reasons-for-Appliance-Breakdowns/public",
  },
};

export const contactData = {
  phone: "+971 4 330 0002",
  whatsapp: "971507464712",
  email: "info@fajservices.ae",
  address: "Warehouse #1, Plot # 598-1131, Dubai Investment Park First, Dubai, UAE",
};

export const heroData = {
  title: "Unimac Washing Machine Repair & Laundry Machine Maintenance Service",
  intro: {
    parts: [
      "At ",
      {
            "text": "FAJ Technical Services L.L.C",
            "strong": true,
            "href": "https://maps.app.goo.gl/soNMACLuaHwdCzKx7",
            "external": true
      },
      " , we provide comprehensive services for UniMac commercial washing machines, dryers, and laundry equipment. Our team specialises in the installation, maintenance, and repair of all UniMac models, including heavy-duty washers, tumble dryers, and stack washer/dryer units, ensuring your laundry operations run smoothly and efficiently. Whether you require scheduled maintenance or urgent repairs for your hotel, hospital, or commercial laundry facility, our experienced technicians are committed to delivering prompt and practical solutions. Trust us to keep your UniMac laundry equipment performing at its best and enjoy the peace of mind that comes with dependable service. Contact us today!"
]
  },
  badge: "AUTHORIZED APPLIANCE CARE",
  contentWidth: "50%",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  image: {
    id: "brandslogo/unimac",
    src: "/img/brandslogo/Unimac.avif",
    alt: "UniMac Laundry Equipment Repair and Service in Dubai",
    width: 600,
    height: 400,
    fit: "contain",
    padding: "20px",
    bg: "#ffffff",
    hideOverlay: true,
  },
};

// Section 1.5: Home Appliances Pricing Cards (Inspection, Cleaning, Installation)
export const pricingData = {
  title: "Transparent & Competitive Home Appliance Pricing",
  subtitle: "Simple, honest pricing with zero hidden fees. All major services backed by warranty.",
  cards: [
    {
      title: "Inspection / Check-Up Cost",
      price: "AED 173",
      period: "Includes Diagnostic Assessment & Reinstallation",
      subtitle: "Just tell us about your faulty appliance, and we will provide a quote for repair / parts. Our technician will arrive at a time that is suitable for you.",
      badge: "Transparent Assessment",
      badgeType: "accent",
      popular: false,
      included: [
        "Comprehensive diagnostic assessment up to two appliances",
        "Expert fault identification and written estimate",
        "Safety and electrical component integrity check",
        "Includes transport and reinstallation at same location",
        "Zero obligation to proceed with major repairs"
      ],
      scope: [
        "Complete electrical testing of wiring, thermostats, and sensors",
        "Mechanical evaluation of motors, compressors, and pumps",
        "Electronic control board and error code diagnostics",
        "Refrigerant leak screening and pressure evaluation",
        "Detailed upfront repair quotation before any work begins"
      ],
      ctaText: "Book Inspection",
      ctaHref: "/services/home-appliances-repair/book-inspection/",
    },
    {
      title: "Appliance Cleaning",
      price: "AED 340",
      period: "Complete Deep Sanitization & Optimization",
      subtitle: "Book reliable appliance cleaning professionals for your equipment. Our teams offer competitive pricing & limited-time availability across Dubai.",
      badge: "50- Days Warranty",
      badgeType: "success",
      popular: true,
      included: [
        "High-pressure deep sanitization and degreasing",
        "Drain line, condenser coil, and filter clearance",
        "Odor neutralization and bacterial disinfection",
        "Operational efficiency optimization test run",
        "Comprehensive 50-day service warranty"
      ],
      scope: [
        "Internal drum and door gasket sanitization",
        "Condenser coil and compressor fan dust evacuation",
        "Filter, drain pan, and lint chute degreasing",
        "Water supply nozzle and spray-arm descaling",
        "Final operational cycle test and hygiene certification"
      ],
      ctaText: "Book Cleaning",
      ctaHref: "/services/home-appliances-repair/book-cleaning/",
    },
    {
      title: "Home Appliances Installation",
      price: "AED 280",
      period: "Certified Professional Setup",
      subtitle: "FAJ expert technicians will provide assistance to install home appliances. Upgrade your kitchen with professional appliance installations!",
      badge: "Factory Standard",
      badgeType: "accent",
      popular: false,
      included: [
        "Unpacking, unboxing, and pre-installation check",
        "Precision leveling and anti-vibration stabilization",
        "Plumbing and electrical connection verification",
        "Initial cycle test run and factory setting calibration",
        "Manufacturer compliance certificate for warranty protection"
      ],
      scope: [
        "Cabinet opening and inlet water valve verification",
        "Secure water supply and waste drain hose mounting",
        "Dedicated electrical circuit load test",
        "Transit bolt extraction and anti-tilt bracket anchoring",
        "Customer orientation and maintenance guidelines overview"
      ],
      ctaText: "Book Installation",
      ctaHref: "/services/home-appliances-repair/book-installation/",
    },
  ],
};

// Section 2: Workshop Drop-off & Fast Reliable Service Cards
export const serviceCenterData = {
  title: "Fast and Reliable Appliance Service Center in Dubai",
  subtitle: "Choose between on-site doorstep repairs or convenient workshop service",
  cards: [
    {
      title: "UniMac Washing Machine Repair Service",
      description: "We understand the essential role commercial washing machines play in your business operations. That's why we offer dependable repair and maintenance services for UniMac washers and dryers in Dubai and Sharjah. Our skilled technicians are committed to delivering expert support for all types of UniMac laundry equipment, from heavy-duty washers to high-capacity dryers. With our professional UniMac washer and dryer repair services, we ensure your commercial laundry machines continue running at peak performance for years to come.",
      icon: "truck"
    },
    {
      title: "Fast and Reliable UniMac Appliances Service",
      description: "At FAJ Technical Services L.L.C, we know that UniMac appliance issues can occur without warning. That's why our skilled technicians offer dependable UniMac appliance repair services across Dubai and Sharjah. With our professional support, you can avoid costly replacements and have your laundry equipment restored to peak performance in no time.",
      icon: "tools"
    }
  ]
};

// Section 3: Inspection and Preventive Care (Numbered Cards 01-06)
export const maintenanceImportanceData = {
  title: "Why is UniMac Appliances Maintenance Service Important in Dubai?",
  subtitle: "Proactive care preserves efficiency, prevents sudden breakdowns, and extends equipment lifetime.",
  cards: [
    {
        "number": "01",
        "title": "UniMac Washing Machines Save Energy & Water",
        "description": "Regular servicing boosts efficiency, reduces energy and water usage, lowers operating costs, and supports eco-friendly laundry operations."
    },
    {
        "number": "02",
        "title": "Washers and Dryers Prevent Breakdowns",
        "description": "Routine maintenance detects minor issues in UniMac washer-dryer units before they escalate into major problems and expensive repairs."
    },
    {
        "number": "03",
        "title": "Commercial Laundry Equipment Improves Efficiency",
        "description": "For hotels, hospitals, laundromats, and other businesses using UniMac machines, regular servicing ensures smooth operations and minimises downtime."
    },
    {
        "number": "04",
        "title": "Washing Machines Extend Lifespan",
        "description": "Proper maintenance reduces wear and tear, keeps parts clean, and helps prevent premature failures, maximising your equipment's lifespan."
    },
    {
        "number": "05",
        "title": "Washers Ensure Hygienic Laundry",
        "description": "Cleaning drums, detergent drawers, and filters regularly prevents mould, odours, and residue, keeping laundry fresh and sanitary."
    },
    {
        "number": "06",
        "title": "Washer Dryer Safety",
        "description": "Inspections help identify hazards such as leaks, electrical issues, and overheating, keeping your facility safe."
    }
]
};

// Section 4: Warning Signals / Problems Grid (4x2 Numbered Grid)
export const commonProblemsData = {
  title: "The Most Common Problems with UniMac Appliances",
  subtitle: "Common faults diagnosed and resolved by our certified repair engineers across Dubai",
  cards: [
    {
        "number": "01",
        "title": "Worn or Damaged Hoses",
        "description": "Check the UniMac washer's drain line and fill hoses for cracks, loose inlet connections, internal leaks, or damaged pipe hoses."
    },
    {
        "number": "02",
        "title": "Loose Connections",
        "description": "Ensure all water connections on your UniMac appliance are secure, especially around the water inlet valve or machine inlet."
    },
    {
        "number": "03",
        "title": "Faulty Door Seals or Gaskets",
        "description": "Inspect the door seals and rubber gaskets of your UniMac washing machine for cracks, wear, or potential water leaks."
    },
    {
        "number": "04",
        "title": "Faulty Drain Pump",
        "description": "A defective drain pump in your UniMac washer can stop proper water drainage. Inspect it carefully for faults that could affect performance."
    },
    {
        "number": "05",
        "title": "Clogged Drain Hose or Pump",
        "description": "Regularly clean your UniMac washing machine's drain hose and check for blockages in the drain pump or inlet filter."
    },
    {
        "number": "06",
        "title": "Loud Noises",
        "description": "Grinding, rumbling, or humming sounds from a UniMac washer may signal problems with the motor, drum spider, or worn bearings."
    },
    {
        "number": "07",
        "title": "Drum Doesn't Rotate",
        "description": "If your UniMac washing machine's drum won't spin, the cause might be a faulty PCB, damaged motor, or worn carbon brushes."
    },
    {
        "number": "08",
        "title": "Door & Lid Switch Issues",
        "description": "A malfunctioning door or lid switch in a UniMac washer can stop the machine from starting or cause it to halt mid-cycle."
    }
]
};

// Section 5: Services Offered (4 Cards, No Images, Clean Distinctive Icons)
export const servicesOfferedData = {
  title: "HERE ARE THE SERVICES WE OFFER FOR UNIMAC APPLIANCES",
  subtitle: "Specialized service solutions tailored to the entire range of UniMac appliances",
  cards: [
    {
        "title": "UniMac Appliance Installation",
        "description": "Professional installation of all UniMac commercial laundry machines to ensure peak performance, efficiency, and safety.",
        "icon": "ac-installation",
        "actionText": "Book Installation"
    },
    {
        "title": "UniMac Appliance Diagnostics",
        "description": "We offer expert diagnostics and eligibility assessments, along with detailed quotes for any issues with your UniMac appliances.",
        "icon": "diagnostics",
        "actionText": "Book Diagnostics"
    },
    {
        "title": "UniMac Appliance Repair Service",
        "description": "Our quick and reliable repair services address leaks, electrical faults, and performance issues for your UniMac machines. Contact us for details on specific services or with any questions you may have!",
        "icon": "ac-repair",
        "actionText": "Book Repair"
    },
    {
        "title": "UniMac Appliance AMC",
        "description": "Our annual maintenance contracts ensure your UniMac equipment remains operational throughout the year, minimising downtime and extending its lifespan.",
        "icon": "file-check",
        "actionText": "Inquire AMC"
    }
]
};

// Section 6: Key Benefits of Service (Distinct Icons, 2 Stats & WhatsApp CTA)
export const benefitsData = {
  title: "The Benefits of UniMac Appliances Service Dubai",
  subtitle: "Why regular maintenance with FAJ delivers lasting value and complete peace of mind",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  whatsappCta: {
    text: "Chat on WhatsApp",
    phone: "+971507464712",
    message: "Hello FAJ, I would like to inquire about UniMac appliance repair services."
  },
  cards: [
    {
        "title": "Ensuring Safety",
        "description": "Routine checks reduce the risk of electrical faults, gas leaks, and other hazards, keeping your home and family safe.",
        "icon": "trust-shield"
    },
    {
        "title": "Optimal Performance",
        "description": "Regular maintenance helps your UniMac appliances run smoothly and efficiently, delivering top performance every time.",
        "icon": "quality-badge"
    },
    {
        "title": "Lower Energy Bills",
        "description": "Energy-efficient UniMac washing machines translate to monthly savings on utility bills, putting more money back in your pocket.",
        "icon": "eco-leaf"
    },
    {
        "title": "Saving Money on Repair",
        "description": "Preventive maintenance catches issues early, reducing the risk of major breakdowns and expensive repair costs.",
        "icon": "coins"
    },
    {
        "title": "Extending Appliance Lifespan",
        "description": "Proper care and timely servicing can significantly increase life of your UniMac washer and dryer, delaying the need for replacements.",
        "icon": "lifespan"
    },
    {
        "title": "Peace of Mind",
        "description": "Knowing your UniMac laundry equipment is in top condition gives you confidence and removes the stress of unexpected failures.",
        "icon": "peace-of-mind"
    }
]
};

// Section 7: Why Choose FAJ (Distinct Icons)
export const whyChooseUsData = {
  title: "CHOOSE US FOR RELIABLE, EXCEPTIONAL SERVICE TAILORED TO YOUR NEEDS!",
  subtitle: "Setting the gold standard for appliance repair across Dubai and Sharjah since 2010",
  cards: [
    {
        "title": "Reliable, Priority, and Quick",
        "description": "You can count on efficient service ! Our same-day repair or next-day service visits ensure that your needs are met quickly.",
        "icon": "clock-fast"
    },
    {
        "title": "Feeling Of Calm",
        "description": "With a maintenance contract , you get a full year of service, ensuring your appliance runs smoothly and providing peace of mind.",
        "icon": "heart-hand"
    },
    {
        "title": "You Are in Control",
        "description": "Choose a day and time for your UniMac appliance repair in Dubai or Sharjah, with a 3-4 hour window for technician arrival.",
        "icon": "shield"
    },
    {
        "title": "We Are Experts",
        "description": "We are experts in UniMac appliance repair. This is why most major brands trust us to handle their service and maintenance needs.",
        "icon": "certified-expert"
    },
    {
        "title": "Great Value",
        "description": "Inspection fee includes diagnosis, transport, and reinstallation up to two UniMac appliances at the same location in Dubai.",
        "icon": "coins"
    },
    {
        "title": "Trustworthy",
        "description": "Our skilled UniMac appliance technicians are highly trained, and we provide excellent service for a variety of major brands.",
        "icon": "rosette-check"
    }
]
};

// Section 8: Service Specialization Types (Converted to Responsive 4x2 Cards Grid)
export const repairOverviewData = {
  title: "We specialize in UniMac appliance services of the following types",
  subtitle: "Dedicated technicians specialized in individual appliance categories across the UniMac lineup",
  items: [
    {
        "title": "UniMac Top-Load Washing Machines",
        "description": "If your UniMac top-load washer is giving you trouble, the expert technicians at FAJ provide reliable repairs to keep your laundry routine running smoothly.",
        "icon": "ac-repair"
    },
    {
        "title": "UniMac Front-Load Washing Machines",
        "description": "Our team at FAJ understands the unique mechanics of UniMac front-load washers. We deliver prompt, efficient repairs to keep your operations uninterrupted.",
        "icon": "snowflake"
    },
    {
        "title": "UniMac Electric Dryers",
        "description": "Facing issues with your UniMac electric dryer? FAJ offers quick diagnostics and effective repairs to restore peak performance.",
        "icon": "ice-crusher"
    },
    {
        "title": "UniMac Gas Dryers",
        "description": "For UniMac gas dryers, our experienced FAJ technicians ensure safe and efficient repair and maintenance services so your equipment runs reliably.",
        "icon": "certified-expert"
    },
    {
        "title": "UniMac Stacked Washer-Dryer Units",
        "description": "If your stacked unit isn't functioning correctly, FAJ provides specialised repair services to keep these space-saving machines operating efficiently.",
        "icon": "droplets"
    },
    {
        "title": "UniMac Commercial Washers",
        "description": "At FAJ, we understand downtime costs money. Our fast and dependable commercial washer repairs minimise disruptions to your business.",
        "icon": "settings"
    },
    {
        "title": "UniMac Commercial Dryers",
        "description": "Just like our washer service, FAJ ensures your UniMac commercial dryers are running at maximum efficiency to handle heavy workloads.",
        "icon": "fan"
    },
    {
        "title": "Coin & Card Operated Laundry Machines",
        "description": "FAJ delivers responsive repair services for UniMac coin and card-operated machines, ensuring user convenience and smooth operation.",
        "icon": "thermometer-sun"
    }
]
};

// Section 9: Service Coverage Directory
export const coverageDirectoryData = {
  title: "We offer service for UniMac appliances in the Dubai area",
  subtitle: "Prompt mobile technician coverage across all 95 major communities in Dubai",
  items: applianceCoverageLocations,
};

// Section 10: Verified Customer Testimonials Carousel
export const testimonialsData = {
  title: "What our clients say About Us",
  subtitle: "Verified reviews from satisfied UniMac appliance owners across Dubai",
  reviews: [
    {
      name: "Haris M",
      role: "Dubai Marina Resident",
      comment: "We're facing the issue with our UniMac appliance and we reached out to FAJ. The technician arrived on time and resolved the fault quickly. Very professional!",
      rating: 5,
    },
    {
      name: "Anusri Chan",
      role: "Palm Jumeirah Villa Owner",
      comment: "Excellent UniMac repair service. The technician came out to fix our machine on the same day. He was very polite, knowledgeable, and took great care.",
      rating: 5,
    },
    {
      name: "Jason Miller",
      role: "JVC Homeowner",
      comment: "FAJ fixed our UniMac appliance in no time! Technician explained everything clearly and gave helpful maintenance tips. Highly recommended.",
      rating: 5,
    },
    {
      name: "Khurram Mahmood",
      role: "Downtown Dubai Resident",
      comment: "Fast, reliable, and fair pricing. The only service center in Dubai I trust for my UniMac kitchen and laundry appliances.",
      rating: 5,
    },
  ],
};

// Section 11: FAQs — MUST BE 2nd TO LAST!
export const faqsData = {
  title: "Frequently Asked Questions",
  subtitle: "Everything you need to know about our repair and maintenance services",
  items: [
    {
      question: "When is the best time to have my UniMac appliance repaired?",
      answer: "When you see a problem, contact our experts right away. If you suspect a problem, such as an appliance not working properly or performing poorly, it may require repair. You don’t have to wait till your appliance breaks to contact our repair service."
    },
    {
      question: "What kinds of UniMac appliances does FAJ repair, replace, maintain, and install?",
      answer: "Our skilled experts have repaired a wide range of appliances, including freezers, refrigerators, dryers, ovens, stoves, microwaves, washers, dish washers, ranges, and trash compactors."
    },
    {
      question: "What should I do when my UniMac appliance breaks?",
      answer: "If your appliance suddenly stops working and you’re not sure why, unplug it straight away. To be safe, you should turn off the main power circuit. Wipe up any leaks that may have happened, such as with a refrigerator or washing machine, but turn it off first. It’s critical to fix the problem as soon as possible, so contact our appliance repair Dubai specialist who can respond quickly."
    },
    {
      question: "How long does FAJ take for a UniMac appliance to be repaired?",
      answer: "Our appliance repair experts can provide an approximate completion time for the job before we start working on it, so you know what to expect. Most minor to moderate issues are resolved on the same day."
    },
    {
      question: "Is it better to repair or replace a UniMac appliance?",
      answer: "If the repair costs less than half the price of a new one and the appliance isn’t too old, repair it. Otherwise, replace it."
    },
    {
      question: "Is it worth it to repair a UniMac refrigerator?",
      answer: "Yes, if it’s under 10 years old and the repair isn’t too expensive. Older models with multiple recurring faults may be better replaced."
    },
    {
      question: "How can I improve the life of my UniMac refrigerator?",
      answer: "Clean the condenser coils regularly, keep door gaskets tight, avoid overloading shelves, set proper cooling temperatures, and ensure the unit is level."
    },
    {
      question: "Why is the UniMac dishwasher not cleaning or draining properly?",
      answer: "It could be due to clogged filters, blocked spray arms, a worn drain pump, or valve issues. Regular descaling and filter cleaning help prevent problems."
    },
    {
      question: "Do UniMac ovens and cookers need regular servicing?",
      answer: "Yes, occasional servicing keeps them safe and efficient. Technicians verify gas burner ignition, calibrate thermostats, inspect heating elements, and test door seals."
    },
    {
      question: "Are original UniMac spare parts used for repairs?",
      answer: "Yes, FAJ prioritizes authentic OEM replacement parts to ensure optimal compatibility, peak efficiency, and long-term durability backed by our comprehensive warranty."
    }
  ],
};

// Section 12: Booking Form — MUST BE AT THE VERY END!
export const bookingData = {
  title: "Book Your UniMac Appliance Service Appointment",
  subtitle: "Fast response, certified technicians, authentic parts, and full warranty.",
  badge: "Easy Online Booking",
  serviceName: "UniMac Home Appliance Repair Service",
};

const pageData = {
  seo: seoData,
  contact: contactData,
  hero: heroData,
  pricing: pricingData,
  serviceCenter: serviceCenterData,
  maintenanceImportance: maintenanceImportanceData,
  commonProblems: commonProblemsData,
  servicesOffered: servicesOfferedData,
  benefits: benefitsData,
  whyChooseUs: whyChooseUsData,
  repairOverview: repairOverviewData,
  coverageDirectory: coverageDirectoryData,
  testimonials: testimonialsData,
  faqs: faqsData,
  booking: bookingData,
};

// Aliases for compatibility
export const pricing = pricingData;
export const primaryServices = pricingData;
export const seo = seoData;
export const contact = contactData;
export const hero = heroData;
export const serviceCenter = serviceCenterData;
export const maintenanceImportance = maintenanceImportanceData;
export const commonProblems = commonProblemsData;
export const servicesOffered = servicesOfferedData;
export const benefits = benefitsData;
export const whyChooseUs = whyChooseUsData;
export const coverageDirectory = coverageDirectoryData;
export const brands = coverageDirectoryData;
export const repairOverview = repairOverviewData;
export const testimonials = testimonialsData;
export const faqs = faqsData;
export const booking = bookingData;

export default pageData;
