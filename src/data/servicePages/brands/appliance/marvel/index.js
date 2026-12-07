// Page Data for Marvel Appliances Service
// Modernized with Authenticated Copy, Pricing, Testimonials, Full 95-Community Coverage, and Unique Visual Hierarchy
import applianceCoverageLocations from "../../../applianceCoverageLocations.js";

export const seoData = {
  title: "Best Marvel Home Appliances Repair in Dubai & Marvel Fix Fridge",
  description: "Expert Marvel home appliances repair, including fridge, washing machine, dishwasher, cooking range, & stove oven fix & service centre in Dubai",
  keywords: "Marvel Fridge Repair, Marvel Washing Machine Repair, Marvel Cooker Repair, Marvel Oven Repair, Marvel Appliances Maintenance, Marvel Refrigerator Fix, Marvel Appliance Service Dubai",
  author: "FAJ Technical Services L.L.C",
  canonical: "https://www.fajservices.ae/services/home-appliances-repair/brands/marvel/",
  robots: "index, follow",
  openGraph: {
    title: "Best Marvel Home Appliances Repair in Dubai & Marvel Fix Fridge",
    description: "Expert Marvel home appliances repair, including fridge, washing machine, dishwasher, cooking range, & stove oven fix & service centre in Dubai",
    url: "https://www.fajservices.ae/services/home-appliances-repair/brands/marvel/",
    type: "website",
    image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/The-Most-Common-Reasons-for-Appliance-Breakdowns/public",
    siteName: "FAJ Technical Services L.L.C",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Marvel Home Appliances Repair in Dubai & Marvel Fix Fridge",
    description: "Expert Marvel home appliances repair, including fridge, washing machine, dishwasher, cooking range, & stove oven fix & service centre in Dubai",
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
  title: "Trusted Marvel Home Appliances Repair Center and Service in Dubai",
  intro: {
    parts: [
      "Need expert help with your Marvel appliances? You're in the right place. ",
      {
            "text": "FAJ Technical Services L.L.C",
            "strong": true,
            "href": "https://maps.app.goo.gl/soNMACLuaHwdCzKx7",
            "external": true
      },
      " has been offering reliable and affordable appliances repair services since 2010. We work with a team of experienced and trusted technicians who understand the specific needs of Marvel appliance repairs and local service demands. Whether you're in Dubai or Sharjah, we'll connect you with a knowledgeable technician who can handle your Marvel appliances with care and precision. Your satisfaction is always our priority."
]
  },
  badge: "AUTHORIZED APPLIANCE CARE",
  contentWidth: "50%",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  image: {
    id: "brandslogo/Marvel",
    alt: "Marvel Home Appliance Repair and Service in Dubai",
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
      title: "Marvel Washing Machine Repair Near You",
      description: "Experiencing problems with your Marvel appliances? FAJ is here to assist with fast and affordable repair services. From washing machines that won't drain and refrigerators that fail to cool, to ovens that won't heat and dishwashers that won't start, we handle it all. Count on us for dependable Marvel appliance repair in Dubai and Sharjah. We offer trusted solutions to get your appliances running smoothly again.",
      icon: "truck"
    },
    {
      title: "Fast and Reliable Marvel Appliances Service",
      description: "At FAJ Technical Services L.L.C, we know that Marvel appliances can break down when you least expect it. That's why our experienced Marvel technicians are ready to provide dependable repair services when you need them most. With our expert help, you can avoid the expense of buying a new appliance and have your Marvel unit working again before it becomes a bigger problem.",
      icon: "tools"
    }
  ]
};

// Section 3: Inspection and Preventive Care (Numbered Cards 01-06)
export const maintenanceImportanceData = {
  title: "Why is Marvel Appliance Maintenance Service Important in Dubai?",
  subtitle: "Proactive care preserves efficiency, prevents sudden breakdowns, and extends equipment lifetime.",
  cards: [
    {
        "number": "01",
        "title": "Marvel Washing Machine Repair in Dubai",
        "description": "Regular maintenance can prolong your Marvel washing machine's lifespan, saving you money."
    },
    {
        "number": "02",
        "title": "Marvel Fridge Repair in Dubai",
        "description": "We are confident that we can quickly get your Marvel refrigerator up and running again."
    },
    {
        "number": "03",
        "title": "Marvel Stove / Oven Repair in Dubai",
        "description": "Catching minor issues early can help prevent them from escalating into expensive repairs."
    },
    {
        "number": "04",
        "title": "Marvel Dishwasher Repair in Dubai",
        "description": "Regular maintenance helps minimise potential problems and improves overall performance."
    },
    {
        "number": "05",
        "title": "Early Problem Detection",
        "description": "Regular inspections can help identify potential problems before they escalate into serious issues."
    },
    {
        "number": "06",
        "title": "Cost-Effective",
        "description": "Maintaining appliances is more cost-effective than replacing or making major repairs, ensuring safety and efficiency in Dubai."
    }
]
};

// Section 4: Warning Signals / Problems Grid (4x2 Numbered Grid)
export const commonProblemsData = {
  title: "The Most Common Problems with Marvel Appliances",
  subtitle: "Common faults diagnosed and resolved by our certified repair engineers across Dubai",
  cards: [
    {
        "number": "01",
        "title": "Marvel Refrigerator",
        "description": "Marvel refrigerator may have cooling problems, usually related to the defrost, motor, compressor, or PCB. Let's reach out to FAJ for potential solutions."
    },
    {
        "number": "02",
        "title": "Marvel Dishwasher",
        "description": "Common issues with Marvel dishwasher include poor cleaning and drying, water leaks, drainage issues, and a few electrical or PCB malfunctions."
    },
    {
        "number": "03",
        "title": "Marvel Washing Machine",
        "description": "Marvel washing machines include problems with drainage, leaks, faulty PCBs, and issues related to the belt, door switch, or drum spinning."
    },
    {
        "number": "04",
        "title": "Marvel Tumble Dryer",
        "description": "Marvel dryer may stop spinning and make unusual noises without properly drying clothes, often due to a faulty heating element or control board."
    },
    {
        "number": "05",
        "title": "Marvel Cooker / Stove",
        "description": "Common issues with Marvel stove include uneven heating and flame problems, such as a broken burner element, a faulty switch, or an electrical gas malfunction."
    },
    {
        "number": "06",
        "title": "Marvel Oven",
        "description": "Marvel ovens often experience issues such as improper heating, unignited burners, ignition problems in gas models, and faulty knobs or controls."
    },
    {
        "number": "07",
        "title": "Marvel Freezer",
        "description": "Common issues with Marvel freezer include water leaks, insufficient ice production, malfunctioning ice makers, and decreased cooling efficiency."
    },
    {
        "number": "08",
        "title": "Coffee Machine Problem",
        "description": "Water flow in coffee makers, whether drip or single-serve, can often become unusually slow or stop entirely due to several possible reasons."
    }
]
};

// Section 5: Services Offered (4 Cards, No Images, Clean Distinctive Icons)
export const servicesOfferedData = {
  title: "HERE ARE THE SERVICES WE OFFER FOR Marvel APPLIANCES",
  subtitle: "Specialized service solutions tailored to the entire range of Marvel appliances",
  cards: [
    {
        "title": "Marvel Appliance Installation",
        "description": "Expert installation of various types and brands of Marvel home appliances to ensure their optimal performance and efficiency.",
        "icon": "ac-installation",
        "actionText": "Book Installation"
    },
    {
        "title": "Marvel Appliance Diagnostics",
        "description": "We offer expert diagnostics and eligibility assessments, along with detailed quotes for issues related to Marvel appliances.",
        "icon": "diagnostics",
        "actionText": "Book Diagnostics"
    },
    {
        "title": "Marvel Appliance Repair Service",
        "description": "We offer fast and effective repair service for Marvel appliances, quickly addressing leaks, electrical issues, and malfunctions. Contact us for details about specific services or any questions you may have!",
        "icon": "ac-repair",
        "actionText": "Book Repair"
    },
    {
        "title": "Marvel Appliance Annual Maintenance Contract",
        "description": "This contract outlines the terms for the annual maintenance of your Marvel appliances, ensuring they function smoothly throughout the year. Enjoy peace of mind with professional care.",
        "icon": "file-check",
        "actionText": "Inquire AMC"
    }
]
};

// Section 6: Key Benefits of Service (Distinct Icons, 2 Stats & WhatsApp CTA)
export const benefitsData = {
  title: "The Benefits of Marvel Appliances Service Dubai",
  subtitle: "Why regular maintenance with FAJ delivers lasting value and complete peace of mind",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  whatsappCta: {
    text: "Chat on WhatsApp",
    phone: "+971507464712",
    message: "Hello FAJ, I would like to inquire about Marvel appliance repair services."
  },
  cards: [
    {
        "title": "Ensuring Safety",
        "description": "Regular inspections are essential for preventing electrical faults, gas leaks, and other hazards, which ensures the safety of your premises.",
        "icon": "trust-shield"
    },
    {
        "title": "Optimal Performance",
        "description": "Regular maintenance helps your Marvel appliances run smoothly and efficiently, delivering the best results every time.",
        "icon": "quality-badge"
    },
    {
        "title": "Lower Energy Bills",
        "description": "Energy-efficient Marvel appliances help you save on utility bills, allowing you to keep more money in your pocket each month.",
        "icon": "eco-leaf"
    },
    {
        "title": "Saving Money on Repair",
        "description": "Preventive services help identify issues early, reducing breakdowns and repairs while enhancing the lifespan of Marvel appliances.",
        "icon": "coins"
    },
    {
        "title": "Extending Appliance Lifespan",
        "description": "Regular maintenance and prompt servicing can significantly prolong the lifespan of your Marvel appliances, delaying the need for replacements.",
        "icon": "lifespan"
    },
    {
        "title": "Peace of Mind",
        "description": "Keeping your Marvel appliances in good working order enhances your confidence and minimizes the stress of unexpected breakdowns.",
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
        "description": "You can count on quick service! Our same-day repairs and next-day service visits ensure your needs are met promptly.",
        "icon": "clock-fast"
    },
    {
        "title": "Feeling Of Calm",
        "description": "With a maintenance contract , you get year-round service to keep your Marvel appliance running smoothly and reliably.",
        "icon": "heart-hand"
    },
    {
        "title": "You Are in Control",
        "description": "Schedule a day and time for your Marvel appliance repair in Dubai or Sharjah, allowing a 3-4 hour window for the technician's arrival.",
        "icon": "shield"
    },
    {
        "title": "We Are Experts",
        "description": "We specialize in Marvel appliance repair, which is why major brands trust us to handle their service and maintenance needs.",
        "icon": "certified-expert"
    },
    {
        "title": "Great Value",
        "description": "Inspection fee includes diagnosis, transport, and reinstallation up to two Marvel appliances at the same location in Dubai.",
        "icon": "coins"
    },
    {
        "title": "Trustworthy",
        "description": "Our skilled technicians specialise in Marvel appliances and provide outstanding service across major appliances.",
        "icon": "rosette-check"
    }
]
};

// Section 8: Service Specialization Types (Converted to Responsive 4x2 Cards Grid)
export const repairOverviewData = {
  title: "We specialize in Marvel appliance services of the following types",
  subtitle: "Dedicated technicians specialized in individual appliance categories across the Marvel lineup",
  items: [
    {
        "title": "Marvel Washing Machine Repair Near You in Dubai",
        "description": "FAJ is here to support you when issues arise. We understand that your Marvel washing machine is vital for daily life, ensuring your laundry stays clean. Contact us for the best Marvel washing machine service center near me in Dubai.",
        "icon": "ac-repair"
    },
    {
        "title": "Marvel Fridge Repair Near You in Dubai",
        "description": "If you are having problems with your Marvel refrigerator, please contact the FAJ team for same-day Marvel refrigerator repair service in Dubai.",
        "icon": "snowflake"
    },
    {
        "title": "Marvel Freezer Repair Near You in Dubai",
        "description": "Our team of qualified technicians is available for Marvel freezer repair and service in Dubai and Sharjah.",
        "icon": "ice-crusher"
    },
    {
        "title": "Marvel Home Appliance Service Center Near You",
        "description": "If you are seeking the best repair service Marvel washer dryer in Dubai, FAJ is an excellent choice. They are well-known for their exceptional service in repairing Marvel fridge freezer and are recognized as the leading provider for repairs of fix Marvel cooking range, stove fixes, induction cooktops, repair Marvel washing machines, and Marvel refrigerator in the area.",
        "icon": "certified-expert"
    },
    {
        "title": "Marvel Dishwasher Repair Near You in Dubai",
        "description": "If you're experiencing issues with your Marvel dishwasher, it might be time for some repair or maintenance. For reliable and top-notch service, consider FAJ's Marvel service center in Dubai, which specializes in integrated Marvel dishwasher repairs. They offer expert assistance to ensure your appliance functions optimally.",
        "icon": "droplets"
    },
    {
        "title": "Marvel Cooking Range and Oven Repair Near You",
        "description": "We provide expert repair service Marvel cooking range and ovens in Dubai. Our skilled technicians are experienced in diagnosing and fixing issues with Marvel refrigerator repair, fix Marvel dishwasher, Marvel dryer fixer, and more.",
        "icon": "settings"
    },
    {
        "title": "Marvel Dryer Repair and Service Near You",
        "description": "Is your Marvel dryer not working properly? Looking for a reliable Marvel dryer service in Dubai? Contact us for same-day assistance!",
        "icon": "fan"
    },
    {
        "title": "Marvel Oven Repair Near Me Dubai",
        "description": "If you're searching for the best company for Marvel oven repair in Dubai, FAJ is an excellent choice. They are renowned for providing exceptional service specifically for Marvel ovens. FAJ is recognized as the leading service center for Marvel oven repair and maintenance in Dubai.",
        "icon": "thermometer-sun"
    }
]
};

// Section 9: Service Coverage Directory
export const coverageDirectoryData = {
  title: "We offer service for Marvel appliances in the Dubai area",
  subtitle: "Prompt mobile technician coverage across all 95 major communities in Dubai",
  items: applianceCoverageLocations,
};

// Section 10: Verified Customer Testimonials Carousel
export const testimonialsData = {
  title: "What our clients say About Us",
  subtitle: "Verified reviews from satisfied Marvel appliance owners across Dubai",
  reviews: [
    {
      name: "Haris M",
      role: "Dubai Marina Resident",
      comment: "We're facing the issue with our Marvel appliance and we reached out to FAJ. The technician arrived on time and resolved the fault quickly. Very professional!",
      rating: 5,
    },
    {
      name: "Anusri Chan",
      role: "Palm Jumeirah Villa Owner",
      comment: "Excellent Marvel repair service. The technician came out to fix our machine on the same day. He was very polite, knowledgeable, and took great care.",
      rating: 5,
    },
    {
      name: "Jason Miller",
      role: "JVC Homeowner",
      comment: "FAJ fixed our Marvel appliance in no time! Technician explained everything clearly and gave helpful maintenance tips. Highly recommended.",
      rating: 5,
    },
    {
      name: "Khurram Mahmood",
      role: "Downtown Dubai Resident",
      comment: "Fast, reliable, and fair pricing. The only service center in Dubai I trust for my Marvel kitchen and laundry appliances.",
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
      question: "When is the best time to have my Marvel appliance repaired?",
      answer: "When you see a problem, contact our experts right away. If you suspect a problem, such as an appliance not working properly or performing poorly, it may require repair. You don’t have to wait till your appliance breaks to contact our repair service."
    },
    {
      question: "What kinds of Marvel appliances does FAJ repair, replace, maintain, and install?",
      answer: "Our skilled experts have repaired a wide range of appliances, including freezers, refrigerators, dryers, ovens, stoves, microwaves, washers, dish washers, ranges, and trash compactors."
    },
    {
      question: "What should I do when my Marvel appliance breaks?",
      answer: "If your appliance suddenly stops working and you’re not sure why, unplug it straight away. To be safe, you should turn off the main power circuit. Wipe up any leaks that may have happened, such as with a refrigerator or washing machine, but turn it off first. It’s critical to fix the problem as soon as possible, so contact our appliance repair Dubai specialist who can respond quickly."
    },
    {
      question: "How long does FAJ take for a Marvel appliance to be repaired?",
      answer: "Our appliance repair experts can provide an approximate completion time for the job before we start working on it, so you know what to expect. Most minor to moderate issues are resolved on the same day."
    },
    {
      question: "Is it better to repair or replace a Marvel appliance?",
      answer: "If the repair costs less than half the price of a new one and the appliance isn’t too old, repair it. Otherwise, replace it."
    },
    {
      question: "Is it worth it to repair a Marvel refrigerator?",
      answer: "Yes, if it’s under 10 years old and the repair isn’t too expensive. Older models with multiple recurring faults may be better replaced."
    },
    {
      question: "How can I improve the life of my Marvel refrigerator?",
      answer: "Clean the condenser coils regularly, keep door gaskets tight, avoid overloading shelves, set proper cooling temperatures, and ensure the unit is level."
    },
    {
      question: "Why is the Marvel dishwasher not cleaning or draining properly?",
      answer: "It could be due to clogged filters, blocked spray arms, a worn drain pump, or valve issues. Regular descaling and filter cleaning help prevent problems."
    },
    {
      question: "Do Marvel ovens and cookers need regular servicing?",
      answer: "Yes, occasional servicing keeps them safe and efficient. Technicians verify gas burner ignition, calibrate thermostats, inspect heating elements, and test door seals."
    },
    {
      question: "Are original Marvel spare parts used for repairs?",
      answer: "Yes, FAJ prioritizes authentic OEM replacement parts to ensure optimal compatibility, peak efficiency, and long-term durability backed by our comprehensive warranty."
    }
  ],
};

// Section 12: Booking Form — MUST BE AT THE VERY END!
export const bookingData = {
  title: "Book Your Marvel Appliance Service Appointment",
  subtitle: "Fast response, certified technicians, authentic parts, and full warranty.",
  badge: "Easy Online Booking",
  serviceName: "Marvel Home Appliance Repair Service",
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
