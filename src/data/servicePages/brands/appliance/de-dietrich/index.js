// Page Data for De Dietrich Service
// Modernized with Authenticated Copy, Pricing, Testimonials, Full 95-Community Coverage, and Unique Visual Hierarchy
import applianceCoverageLocations from "../../../applianceCoverageLocations.js";

export const seoData = {
  title: "De Dietrich Appliances | De Dietrich Stove & Oven Repair in Dubai",
  description: "Trusted De Dietrich appliance repair in Dubai. Book now for De Dietrich fridge, freezer, dishwasher, washer dryer, stove, and oven repair & service center",
  keywords: "De Dietrich appliance repair, De Dietrich fridge repair, De Dietrich oven repair, De Dietrich induction hob repair, De Dietrich dishwasher repair, De Dietrich washing machine repair Dubai",
  author: "FAJ Technical Services L.L.C",
  canonical: "https://www.fajservices.ae/services/home-appliances-repair/brands/de-dietrich/",
  robots: "index, follow",
  openGraph: {
    title: "De Dietrich Appliances | De Dietrich Stove & Oven Repair in Dubai",
    description: "Trusted De Dietrich appliance repair in Dubai. Book now for De Dietrich fridge, freezer, dishwasher, washer dryer, stove, and oven repair & service center",
    url: "https://www.fajservices.ae/services/home-appliances-repair/brands/de-dietrich/",
    type: "website",
    image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/The-Most-Common-Reasons-for-Appliance-Breakdowns/public",
    siteName: "FAJ Technical Services L.L.C",
  },
  twitter: {
    card: "summary_large_image",
    title: "De Dietrich Appliances | De Dietrich Stove & Oven Repair in Dubai",
    description: "Trusted De Dietrich appliance repair in Dubai. Book now for De Dietrich fridge, freezer, dishwasher, washer dryer, stove, and oven repair & service center",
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
  title: "Fast, Reliable De Dietrich Home Appliances Repair & Service Near You, Dubai",
  intro: {
    parts: [
      "Are you having problems finding a trustworthy technician for your De Dietrich home appliances? At ",
      {
            "text": "FAJ Technical Services L.L.C",
            "strong": true,
            "href": "https://maps.app.goo.gl/soNMACLuaHwdCzKx7",
            "external": true
      },
      " , we've been providing trusted and affordable services since 2010. At FAJ, our field technicians are fully equipped to De Dietrich appliances service and repair all De Dietrich appliances, including De Dietrich washing machines, cookers, ovens, and tumble dryers. We perform a safety check after each De Dietrich repair and provide a warranty on all parts and labor. As a De Dietrich appliance service center, we ensure prompt and professional service with a warranty on all work."
]
  },
  badge: "AUTHORIZED APPLIANCE CARE",
  contentWidth: "50%",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  image: {
    id: "brandslogo/DeDietrichLogo",
    alt: "De Dietrich Home Appliance Repair and Service in Dubai",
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
      title: "De Dietrich Fridge Repair and Service Near You",
      description: "If you need repair services for your De Dietrich refrigerator, FAJ is here to help! We offer fast and affordable solutions for a wide range of De Dietrich fridge issues. Whether you're dealing with a built-in washing machine that won't drain, a De Dietrich refrigerator that isn't cooling, an oven that won't heat, or a De Dietrich dishwasher that won't start, our expert repair team in Dubai and Sharjah is ready to assist you. As a trusted De Dietrich fridge service provider, we respond quickly to restore your De Dietrich appliances to full working order.",
      icon: "truck"
    },
    {
      title: "De Dietrich Oven Repair and Service in Dubai",
      description: "We often overlook the importance of our De Dietrich oven or stove. If your oven isn't heating properly, it's time to get help. At FAJ, our experienced team can assist you at home with De Dietrich induction hobs and has many spare parts readily available. We aim to provide same-day repair services to keep your De Dietrich cooker running smoothly, prioritising your convenience.",
      icon: "tools"
    }
  ]
};

// Section 3: Inspection and Preventive Care (Numbered Cards 01-06)
export const maintenanceImportanceData = {
  title: "Why is De Dietrich Appliance Maintenance Service Important in Dubai?",
  subtitle: "Proactive care preserves efficiency, prevents sudden breakdowns, and extends equipment lifetime.",
  cards: [
    {
        "number": "01",
        "title": "De Dietrich Washing Machine Repair in Dubai",
        "description": "Regular maintenance can extend the lifespan of your washing machine, ultimately saving you money on replacement costs."
    },
    {
        "number": "02",
        "title": "De Dietrich Fridge Repair in Dubai",
        "description": "We are fully confident that we can get your De Dietrich refrigerator running again in no time."
    },
    {
        "number": "03",
        "title": "De Dietrich Stove / Oven Repair in Dubai",
        "description": "Identifying minor issues early helps prevent them from developing into costly repairs."
    },
    {
        "number": "04",
        "title": "De Dietrich Dishwasher Repair in Dubai",
        "description": "Consistent maintenance helps reduce potential issues and enhances overall performance."
    },
    {
        "number": "05",
        "title": "Early Problem Detection",
        "description": "Routine checks help identify potential issues before they become serious."
    },
    {
        "number": "06",
        "title": "Cost-Effective",
        "description": "Maintaining appliances is cheaper than replacements or major repairs, making it smart choice for safety and efficiency in Dubai."
    }
]
};

// Section 4: Warning Signals / Problems Grid (4x2 Numbered Grid)
export const commonProblemsData = {
  title: "The Most Common Problems with De Dietrich Appliances",
  subtitle: "Common faults diagnosed and resolved by our certified repair engineers across Dubai",
  cards: [
    {
        "number": "01",
        "title": "De Dietrich Refrigerator",
        "description": "Common malfunctions of De Dietrich refrigerators often involve cooling issues, such as problems with the defrost, fan motor, compressor, or coils."
    },
    {
        "number": "02",
        "title": "De Dietrich Dishwasher",
        "description": "Common issues with De Dietrich dishwasher include poor cleaning and drying, water leaks, drainage problems, and occasional electrical or PCB failures."
    },
    {
        "number": "03",
        "title": "De Dietrich Washing Machine",
        "description": "De Dietrich washing machines include drainage problems, leaks, faulty PCBs, and issues with the belt, door switch, or drum spinning."
    },
    {
        "number": "04",
        "title": "De Dietrich Tumble Dryer",
        "description": "De Dietrich dryers may stop spinning and make noise while failing to dry clothes. Common issues include a faulty heating element or control board."
    },
    {
        "number": "05",
        "title": "De Dietrich Cooker / Stove",
        "description": "Common issues with De Dietrich stoves include uneven heating and flame problems, such as a broken burner element, faulty switch, or an electric gas malfunction."
    },
    {
        "number": "06",
        "title": "De Dietrich Oven",
        "description": "De Dietrich ovens often have issues like improper heating, unignited burners, ignition problems in gas models, and faulty knobs or controls."
    },
    {
        "number": "07",
        "title": "De Dietrich Freezer",
        "description": "Common De Dietrich freezer include frequent water leaks, consistently low ice production, a faulty ice maker, and noticeably reduced cooling efficiency."
    },
    {
        "number": "08",
        "title": "Coffee Machine Problem",
        "description": "There are several possible reasons why water flow in coffee makers, whether drip or single-serve, is often unusually slow or completely absent."
    }
]
};

// Section 5: Services Offered (4 Cards, No Images, Clean Distinctive Icons)
export const servicesOfferedData = {
  title: "HERE ARE THE SERVICES WE OFFER FOR De Dietrich APPLIANCES",
  subtitle: "Specialized service solutions tailored to the entire range of De Dietrich equipment",
  cards: [
    {
        "title": "De Dietrich Appliance Installation",
        "description": "Professional installation of various types of De Dietrich home appliances ensures optimal performance and efficiency.",
        "icon": "ac-installation",
        "actionText": "Book Installation"
    },
    {
        "title": "De Dietrich Appliance Diagnostics",
        "description": "We provide expert diagnostics and eligibility assessments, along with detailed quotes for De Dietrich appliance issues.",
        "icon": "diagnostics",
        "actionText": "Book Diagnostics"
    },
    {
        "title": "De Dietrich Appliance Repair Service",
        "description": "We provide fast and effective repair services for De Dietrich appliances, quickly addressing leaks, electrical issues, and malfunctions. Contact us for details on specific services or any questions you may have!",
        "icon": "ac-repair",
        "actionText": "Book Repair"
    },
    {
        "title": "De Dietrich Appliance Annual Maintenance Contract",
        "description": "This contract details the terms for annual maintenance of your De Dietrich appliances, ensuring they operate smoothly all year. Enjoy peace of mind with expert care.",
        "icon": "file-check",
        "actionText": "Inquire AMC"
    }
]
};

// Section 6: Key Benefits of Service (Distinct Icons, 2 Stats & WhatsApp CTA)
export const benefitsData = {
  title: "The Benefits of De Dietrich Appliances Service Dubai",
  subtitle: "Why regular maintenance with FAJ delivers lasting value and complete peace of mind",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  whatsappCta: {
    text: "Chat on WhatsApp",
    phone: "+971507464712",
    message: "Hello FAJ, I would like to inquire about De Dietrich appliance repair services."
  },
  cards: [
    {
        "title": "Ensuring Safety",
        "description": "Regular inspections are vital for preventing electrical faults, gas leaks, and other hazards, ensuring the safety of your premises.",
        "icon": "trust-shield"
    },
    {
        "title": "Optimal Performance",
        "description": "Regular maintenance helps your De Dietrich appliances run smoothly and efficiently, delivering the best results every time.",
        "icon": "quality-badge"
    },
    {
        "title": "Lower Energy Bills",
        "description": "Energy-efficient De Dietrich appliances lead to monthly savings on utility bills, allowing you to keep more money in your pocket.",
        "icon": "eco-leaf"
    },
    {
        "title": "Saving Money on Repair",
        "description": "Preventive services identify issues early, minimizing breakdowns and repairs while extending the lifespan of De Dietrich appliances.",
        "icon": "coins"
    },
    {
        "title": "Extending Appliance Lifespan",
        "description": "Proper maintenance and timely servicing can greatly extend the lifespan of your De Dietrich appliances, postponing the need for replacements.",
        "icon": "lifespan"
    },
    {
        "title": "Peace of Mind",
        "description": "Ensuring your De Dietrich appliances are functioning well boosts your confidence and reduces the stress of unexpected failures.",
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
        "description": "You can rely on prompt service! Our same-day repairs or next-day service visits ensure your needs are addressed swiftly.",
        "icon": "clock-fast"
    },
    {
        "title": "Feeling Of Calm",
        "description": "With a maintenance contract , you get year-round service to keep your De Dietrich appliance running smoothly and reliably.",
        "icon": "heart-hand"
    },
    {
        "title": "You Are in Control",
        "description": "Choose a day and time for your De Dietrich appliance repair in Dubai or Sharjah, allowing a 3-4 hour window for our technician's arrival.",
        "icon": "shield"
    },
    {
        "title": "We Are Experts",
        "description": "We are specialists in De Dietrich appliance repair, which is why major brands trust us to manage their service and maintenance.",
        "icon": "certified-expert"
    },
    {
        "title": "Great Value",
        "description": "Inspection fee includes diagnosis, transport, and reinstallation up to two De Dietrich appliances at the same location in Dubai.",
        "icon": "coins"
    },
    {
        "title": "Trustworthy",
        "description": "Our skilled technicians specialise in De Dietrich appliances and provide outstanding service across major appliances.",
        "icon": "rosette-check"
    }
]
};

// Section 8: Service Specialization Types (Converted to Responsive 4x2 Cards Grid)
export const repairOverviewData = {
  title: "We specialize in De Dietrich appliance services of the following types",
  subtitle: "Dedicated technicians specialized in individual categories across the De Dietrich lineup",
  items: [
    {
        "title": "De Dietrich Washing Machine Repair Near You in Dubai",
        "description": "FAJ is here to support you when things go wrong. We understand that your De Dietrich washing machine is essential for daily life, keeping your laundry clean.",
        "icon": "settings"
    },
    {
        "title": "De Dietrich Fridge Repair Near You in Dubai",
        "description": "If you are experiencing issues with your De Dietrich refrigerator, please contact the FAJ team for same-day De Dietrich refrigerator repair service in Dubai.",
        "icon": "certified-expert"
    },
    {
        "title": "De Dietrich Freezer Repair Near You in Dubai",
        "description": "For De Dietrich freezer repair and service in Dubai and Sharjah, our team of qualified technicians is available.",
        "icon": "ac-repair"
    },
    {
        "title": "De Dietrich Home Appliance Service Center Near You",
        "description": "If you are looking for the best repair service for De Dietrich washer dryer in Dubai, FAJ is an excellent choice. They are renowned for their outstanding service in repairing De Dietrich fridge freezer and are recognized as the leading provider for the repair of De Dietrich cooking ranges, stove fixes, induction, cooktop fixes, washing machines repair, and refrigerator repairs in the area.",
        "icon": "shield"
    },
    {
        "title": "De Dietrich Dishwasher Repair Near You in Dubai",
        "description": "Your De Dietrich dishwasher may need repair or maintenance. For high-quality integrated De Dietrich dishwasher repair and service center in Dubai, rely on FAJ.",
        "icon": "ice-crusher"
    },
    {
        "title": "De Dietrich Cooking Range and Oven Repair Near You",
        "description": "We offer expert repair services for De Dietrich cooking ranges and ovens in Dubai. Our skilled technicians are knowledgeable and experienced in diagnosing and fixing issues with De Dietrich refrigerators, dishwashers, dryers, and more.",
        "icon": "fan"
    },
    {
        "title": "De Dietrich Dryer Repair and Service Near You",
        "description": "Are you worried about your De Dietrich dryer not working properly? Looking for a reliable De Dietrich laundry machine company in Dubai? Contact us for same-day service!",
        "icon": "droplets"
    },
    {
        "title": "De Dietrich Oven Repair Near Me Dubai",
        "description": "If you are looking for the best company for De Dietrich oven repairs in Dubai, FAJ is the perfect choice. They are well-known for providing exceptional service for De Dietrich oven repairs . FAJ is recognized as the leading service center for De Dietrich ovens in the area.",
        "icon": "thermometer-sun"
    }
]
};

// Section 9: Service Coverage Directory
export const coverageDirectoryData = {
  title: "We offer service for De Dietrich appliances in the Dubai area",
  subtitle: "Prompt mobile technician coverage across all 95 major communities in Dubai",
  items: applianceCoverageLocations,
};

// Section 10: Verified Customer Testimonials Carousel
export const testimonialsData = {
  title: "What our clients say About Us",
  subtitle: "Verified reviews from satisfied De Dietrich owners across Dubai",
  reviews: [
    {
      name: "Haris M",
      role: "Dubai Marina Resident",
      comment: "We're facing the issue with our De Dietrich and we reached out to FAJ. The technician arrived on time and resolved the fault quickly. Very professional!",
      rating: 5,
    },
    {
      name: "Anusri Chan",
      role: "Palm Jumeirah Villa Owner",
      comment: "Excellent De Dietrich repair service. The technician came out to fix our machine on the same day. He was very polite, knowledgeable, and took great care.",
      rating: 5,
    },
    {
      name: "Jason Miller",
      role: "JVC Homeowner",
      comment: "FAJ fixed our De Dietrich in no time! Technician explained everything clearly and gave helpful maintenance tips. Highly recommended.",
      rating: 5,
    },
    {
      name: "Khurram Mahmood",
      role: "Downtown Dubai Resident",
      comment: "Fast, reliable, and fair pricing. The only service center in Dubai I trust for my De Dietrich servicing.",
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
        "question": "When is the best time to have my De Dietrich appliance serviced?",
        "answer": "Contact our master technicians immediately if you detect touch control errors, temperature fluctuations in ovens or refrigeration, or ignition failures on induction and gas hobs."
    },
    {
        "question": "What De Dietrich luxury appliances does FAJ service in Dubai?",
        "answer": "We repair the complete De Dietrich luxury portfolio: pyrolytic ovens, steam ovens, induction hobs, downdraft extractors, integrated dishwashers, French door refrigerators, and washer-dryers."
    },
    {
        "question": "What should I do if my De Dietrich induction hob shows an error code?",
        "answer": "Turn off the hob at the dedicated circuit breaker for 5 minutes to reset the internal power inverter boards. If the error code reappears upon restoring power, contact FAJ for circuit diagnostics."
    },
    {
        "question": "How long does a De Dietrich appliance repair take?",
        "answer": "Our fully stocked mobile service vans carry the most common genuine De Dietrich sensors, heating elements, and electronic boards, enabling same-day resolutions across Dubai."
    },
    {
        "question": "Is it worth repairing a De Dietrich premium appliance?",
        "answer": "Yes. De Dietrich appliances are precision French-engineered luxury investments designed to operate efficiently for 15+ years. Professional component restoration protects your high initial investment."
    },
    {
        "question": "Why is my De Dietrich oven not heating to the set temperature?",
        "answer": "Temperature variances in luxury ovens are usually caused by a degraded heating element, a faulty PT1000 temperature sensor, or an electronic relay issue on the main power board."
    },
    {
        "question": "Why is my integrated De Dietrich dishwasher not draining properly?",
        "answer": "Drainage failures are commonly caused by food debris trapped in the filter assembly, a blocked non-return valve, or a defective electronic drain pump motor."
    },
    {
        "question": "How can I maintain my De Dietrich pyrolytic oven for optimal performance?",
        "answer": "Remove all side racks and telescopic rails prior to running high-heat pyrolytic cleaning cycles, wipe the inner glass with non-abrasive cleaners, and inspect door seals every 6 months."
    },
    {
        "question": "Do De Dietrich appliances require certified repair technicians?",
        "answer": "Yes. De Dietrich's advanced sensor technology and sophisticated microprocessor control modules require specialized diagnostic tools and factory-trained engineers."
    },
    {
        "question": "Are original De Dietrich replacement parts guaranteed by FAJ?",
        "answer": "Yes, FAJ only uses genuine OEM De Dietrich spare parts directly sourced from verified distributors, ensuring full compatibility and covered by our comprehensive warranty."
    }
]
};

// Section 12: Booking Form — MUST BE AT THE VERY END!
export const bookingData = {
  title: "Book Your De Dietrich Service Appointment",
  subtitle: "Fast response, certified technicians, authentic parts, and full warranty.",
  badge: "Easy Online Booking",
  serviceName: "De Dietrich Home Appliance Repair Service",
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
