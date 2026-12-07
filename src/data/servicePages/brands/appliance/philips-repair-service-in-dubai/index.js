// Page Data for Philips Kitchen Appliances Service
// Modernized with Authenticated Copy, Pricing, Testimonials, Full 95-Community Coverage, and Unique Visual Hierarchy
import applianceCoverageLocations from "../../../applianceCoverageLocations.js";

export const seoData = {
  title: "Philips Kitchen Appliance Repair & Service Center Dubai",
  description: "Trusted Philips appliance repair in Dubai. Same-day service for air fryers, coffee makers, blenders, vacuum cleaners, steam generators, and food processors.",
  keywords: "philips appliance repair dubai, philips airfryer repair, philips coffee machine repair, philips vacuum repair, philips blender repair, philips service center dubai",
  canonical: "https://www.fajservices.ae/services/home-appliances-repair/brands/philips-repair-service-in-dubai/",
  robots: "index, follow",
  openGraph: {
    title: "Philips Kitchen Appliance Repair & Service Center Dubai",
    description: "Trusted Philips appliance repair in Dubai. Same-day service for air fryers, coffee makers, blenders, vacuum cleaners, steam generators, and food processors.",
    url: "https://www.fajservices.ae/services/home-appliances-repair/brands/philips-repair-service-in-dubai/",
    type: "website",
    siteName: "FAJ Technical Services L.L.C"
  }
};

export const contactData = {
  phone: "+971 4 330 0002",
  whatsapp: "971507464712",
  email: "info@fajservices.ae",
  address: "Warehouse #1, Plot # 598-1131, Dubai Investment Park First, Dubai, UAE",
};

export const heroData = {
  title: "Fast, Reliable Philips Appliance Repair and Services Near You, Dubai",
  intro: {
    parts: [
      "We are a Dubai-based technical services company established in 2010, providing reliable support that you may not find elsewhere. Our team consists of qualified technicians specialising in Philips kitchen appliance repair in Dubai. Our extensive range of services includes the repair of different Philips products such as coffee makers, kitchen appliances, garment care devices, vacuum cleaners, mops, air fryers, blenders, juicers, pasta makers, grills, toasters, kettles, home draft beer machines, and espresso machines. We service both full-automatic and manual espresso machines, as well as capsule coffee machines. Additionally, we offer repair services for handheld steamers, steam irons, steam generators, garment essentials, electric mops, robot vacuums, air purifiers, and multifunctional humidifiers. If you need assistance, our service center is located nearby.",
      " At ",
      {
            "text": "FAJ Technical Services L.L.C",
            "strong": true,
            "href": "https://maps.app.goo.gl/soNMACLuaHwdCzKx7",
            "external": true
      },
      ", we provide reliable and responsive assistance to keep your home appliances running smoothly."
]
  },
  badge: "AUTHORIZED APPLIANCE CARE",
  contentWidth: "50%",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  brandName: "PHILIPS",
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
      title: "Same-Day Philips Kitchen Appliance Repair Service",
      description: "When your Philips kitchen appliances break down, it can disrupt your daily routine. We specialise in repairing a wide range of Philips products, including vacuum cleaners, air fryers, blenders, food processors, microwaves, and coffee makers.",
      icon: "truck"
    },
    {
      title: "Fast and Reliable Philips Appliances Service Near You",
      description: "If you need repair or cleaning service for your Philips kitchen appliances, contact FAJ. We are here to provide prompt, certified assistance across Dubai.",
      icon: "tools"
    }
  ]
};

// Section 3: Inspection and Preventive Care (Numbered Cards 01-06)
export const maintenanceImportanceData = {
  title: "Here are 8 Common Problems with Philips Kitchen Appliances",
  subtitle: "Proactive care preserves efficiency, prevents sudden breakdowns, and extends equipment lifetime.",
  cards: [
    {
        "number": "01",
        "title": "Extended Lifespan",
        "description": "Managing for your appliances helps maintain their condition and extends their lifespan, safeguarding your investment."
    },
    {
        "number": "02",
        "title": "Energy Efficiency",
        "description": "Regular maintenance helps to identify issues early, reducing energy usage and lowering electricity costs."
    },
    {
        "number": "03",
        "title": "Avoids Costly Repairs",
        "description": "Routine servicing addresses minor issues before they escalate into major problems with appliances."
    },
    {
        "number": "04",
        "title": "Expert Technician",
        "description": "Philips offers a specialised service and repair center, ensuring that repairs are made with genuine parts."
    },
    {
        "number": "05",
        "title": "Warranty Protection",
        "description": "Regular maintenance is essential to meet warranty requirements, as defects must arise from normal use rather than neglect."
    },
    {
        "number": "06",
        "title": "Operational Safety & Compliance",
        "description": "Routine diagnostic inspections ensure electrical safety, prevent short-circuits, and protect your home wiring."
    }
]
};

// Section 4: Warning Signals / Problems Grid (4x2 Numbered Grid)
export const commonProblemsData = {
  title: "Here are 8 Common Problems with Philips Kitchen Appliances",
  subtitle: "Common faults diagnosed and resolved by our certified repair engineers across Dubai",
  cards: [
    {
        "number": "01",
        "title": "Appliance Will Not Start",
        "description": "If parts aren't assembled correctly (e.g., the Airfryer basket or blender jar), the safety system will prevent the unit from working."
    },
    {
        "number": "02",
        "title": "Sudden Shutdown During Use",
        "description": "Mixer grinders and blenders can stop suddenly if the automatic overload protection activates due to excessive load or continuous use."
    },
    {
        "number": "03",
        "title": "Airfryer Not Turning On",
        "description": "Common issues may include faulty power outlets, improper connections, or an unset timer."
    },
    {
        "number": "04",
        "title": "Error Codes on Digital Display",
        "description": "Specific models may display error signals if there is a failure in the electronic system or a motor issue."
    },
    {
        "number": "05",
        "title": "Smoke Coming from Airfryer",
        "description": "Typically caused by cooking fatty foods, excess oil drips onto the heated base, or residue remains from previous cooking sessions."
    },
    {
        "number": "06",
        "title": "Unresponsive Touchscreen/Buttons",
        "description": "Occurs when the screen is dirty, greasy, or when the unit requires a soft reset to recalibrate the electronic control panel."
    },
    {
        "number": "07",
        "title": "Leaking from Blender/Juicer",
        "description": "Generally caused by a worn sealing ring (gasket) or an improperly tightened jar assembly on the base."
    },
    {
        "number": "08",
        "title": "Kettle Not Heating",
        "description": "This issue is usually caused by faulty heating elements or damaged wiring, and it often requires professional service for resolution."
    }
]
};

// Section 5: Services Offered (4 Cards, No Images, Clean Distinctive Icons)
export const servicesOfferedData = {
  title: "HERE ARE THE SERVICES WE OFFER FOR PHILIPS APPLIANCES",
  subtitle: "Specialized service solutions tailored to the entire range of Philips Kitchen Appliances equipment",
  cards: [
    {
        "title": "Installation & Setup",
        "description": "Professional unboxing, assembly, and calibrated setup for all Philips kitchen and household appliances.",
        "icon": "ac-installation",
        "actionText": "Book Installation"
    },
    {
        "title": "Diagnostics & Inspection",
        "description": "Precision fault detection for motors, heating elements, power circuit boards, and electronic sensors on Philips devices.",
        "icon": "diagnostics",
        "actionText": "Book Diagnostics"
    },
    {
        "title": "Repair & Component Replacement",
        "description": "Expert component replacement using authentic OEM Philips parts to restore complete functionality.",
        "icon": "ac-repair",
        "actionText": "Book Repair"
    },
    {
        "title": "Annual Maintenance & Deep Cleaning",
        "description": "Preventative servicing, internal descaling, decarbonization, and motor lubrication packages across Dubai.",
        "icon": "file-check",
        "actionText": "Inquire AMC"
    }
]
};

// Section 6: Key Benefits of Service (Distinct Icons, 2 Stats & WhatsApp CTA)
export const benefitsData = {
  title: "The Benefits of Philip Service in Dubai",
  subtitle: "Why regular maintenance with FAJ delivers lasting value and complete peace of mind",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" }
  ],
  whatsappCta: {
    text: "Chat on WhatsApp",
    phone: "+971507464712",
    message: "Hello FAJ, I would like to inquire about Philips appliance repair services."
  },
  cards: [
    {
        "title": "Ensuring Safety",
        "description": "Routine checks reduce the risk of electrical faults, gas leaks, and other hazards, keeping your home and family safe.",
        "icon": "trust-shield"
    },
    {
        "title": "Optimal Performance",
        "description": "Regular maintenance helps your Philips run smoothly and efficiently, delivering the best results every time.",
        "icon": "quality-badge"
    },
    {
        "title": "Lower Energy Bills",
        "description": "Energy-efficient Philips translate to monthly savings on utility bills, putting more money back in your pocket.",
        "icon": "eco-leaf"
    },
    {
        "title": "Saving Money on Repair",
        "description": "Preventive maintenance catches issues early, reducing the risk of major breakdowns and expensive repair costs.",
        "icon": "coins"
    },
    {
        "title": "Philips Lifespan",
        "description": "Proper care and timely servicing can significantly increase life of your Philips, delaying the need for replacements.",
        "icon": "lifespan"
    },
    {
        "title": "Peace of Mind",
        "description": "Knowing your Philips are in top condition gives you confidence and removes the stress of unexpected failures.",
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
        "description": "With a maintenance contract , you get a full year of service, ensuring your Philips runs smoothly and providing peace of mind.",
        "icon": "heart-hand"
    },
    {
        "title": "You Are in Control",
        "description": "Choose a day and time for your Philips repair in Dubai or Sharjah. With a 3-4 hour window for when our technician will arrive.",
        "icon": "shield"
    },
    {
        "title": "We Are Experts",
        "description": "We are experts in Philips repair. This is why most major brands trust us to handle their service and maintenance needs.",
        "icon": "certified-expert"
    },
    {
        "title": "Great Value",
        "description": "Inspection fee includes diagnosis, transport, and reinstallation upto two Philips at the same location in Dubai.",
        "icon": "coins"
    },
    {
        "title": "Trustworthy",
        "description": "Our skilled Philips technicians are highly trained, and we provide excellent service for a variety of major brands.",
        "icon": "rosette-check"
    }
]
};

// Section 8: Service Specialization Types (Converted to Responsive 4x2 Cards Grid)
export const repairOverviewData = {
  title: "Cost-Effective Philips Appliances and Electric Tools Repair Services Near You",
  subtitle: "Dedicated technicians specialized in individual categories across the Philips Kitchen Appliances lineup",
  items: [
    {
        "title": "Philips Airfryer & Airfryer XXL Repair",
        "description": "Advanced diagnostics for digital display error codes, heating coils, and circulating fan motors.",
        "icon": "settings"
    },
    {
        "title": "Philips Espresso & LatteGo Coffee Machine Service",
        "description": "Brew group realignment, ceramic grinder burr calibration, and LatteGo frother repair.",
        "icon": "certified-expert"
    },
    {
        "title": "Philips SpeedPro & 8000 Series Cordless Vacuum Repair",
        "description": "360-degree suction nozzle repairs, battery cell replacements, and digital motor tune-ups.",
        "icon": "ac-repair"
    },
    {
        "title": "Philips Blender & Avance Food Processor Repair",
        "description": "ProBlend 6 blade repairs, thermal safety fuse replacement, and variable speed dial fixes.",
        "icon": "shield"
    },
    {
        "title": "Philips PerfectCare Steam Generator Iron Repair",
        "description": "OptimalTEMP boiler descaling, high-pressure steam solenoid repairs, and soleplate care.",
        "icon": "ice-crusher"
    },
    {
        "title": "Philips Electric Kettle & Tea Maker Service",
        "description": "Flat heating element descaling, dry-boil safety switch checks, and cord base replacement.",
        "icon": "fan"
    },
    {
        "title": "Philips Juicer & Citrus Press Repair",
        "description": "Micro-mesh sieve clearing, high-torque motor gear repair, and anti-drip spout replacement.",
        "icon": "droplets"
    },
    {
        "title": "Philips Induction Cooker & Multi-Cooker Repair",
        "description": "IGBT inverter board repair, digital sensor replacement, and induction coil calibration.",
        "icon": "thermometer-sun"
    }
]
};

// Section 9: Service Coverage Directory
export const coverageDirectoryData = {
  title: "We offer service for Philips appliances in the Dubai area",
  subtitle: "Prompt mobile technician coverage across all 95 major communities in Dubai",
  items: applianceCoverageLocations,
};

// Section 10: Verified Customer Testimonials Carousel
export const testimonialsData = {
  title: "What our clients say About Us",
  subtitle: "Verified reviews from satisfied Philips Kitchen Appliances owners across Dubai",
  reviews: [
    {
      name: "Haris M",
      role: "Dubai Marina Resident",
      comment: "We're facing the issue with our Philips Kitchen Appliances and we reached out to FAJ. The technician arrived on time and resolved the fault quickly. Very professional!",
      rating: 5,
    },
    {
      name: "Anusri Chan",
      role: "Palm Jumeirah Villa Owner",
      comment: "Excellent Philips Kitchen Appliances repair service. The technician came out to fix our machine on the same day. He was very polite, knowledgeable, and took great care.",
      rating: 5,
    },
    {
      name: "Jason Miller",
      role: "JVC Homeowner",
      comment: "FAJ fixed our Philips Kitchen Appliances in no time! Technician explained everything clearly and gave helpful maintenance tips. Highly recommended.",
      rating: 5,
    },
    {
      name: "Khurram Mahmood",
      role: "Downtown Dubai Resident",
      comment: "Fast, reliable, and fair pricing. The only service center in Dubai I trust for my Philips Kitchen Appliances servicing.",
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
        "question": "When should I have my Philips appliance checked by a technician?",
        "answer": "Have your appliance inspected as soon as you experience error codes on digital screens, unexpected shutdowns, loss of suction in vacuums, or heating issues in Airfryers."
    },
    {
        "question": "What Philips appliances does FAJ service in Dubai?",
        "answer": "We repair Philips Airfryers (Essential, XXL, Combi), espresso and coffee machines (LatteGo series), SpeedPro vacuum cleaners, blenders, juicers, garment steamers, and multi-cookers."
    },
    {
        "question": "What should I do if my Philips Airfryer displays an error code (e.g. E1 or Er)?",
        "answer": "Unplug the unit for 15 minutes to reset the microcomputer. If the error code reappears after cooling down, the NTC temperature sensor or main PCB board requires servicing."
    },
    {
        "question": "Why is smoke or burning odors coming from my Philips Airfryer?",
        "answer": "White smoke usually occurs from excess grease splattering against the exposed upper heating element. We provide deep sanitization and heating coil decarbonization."
    },
    {
        "question": "How long does a Philips appliance repair take?",
        "answer": "Most electronic sensor replacements, motor repairs, and thermal safety fixes are diagnosed and resolved within 24 to 48 hours at our Dubai workshop."
    },
    {
        "question": "Is it worth repairing my Philips XXL Airfryer or LatteGo coffee machine?",
        "answer": "Yes, Philips premium appliances represent significant household investments. Fixing individual electronic components or pump assemblies costs substantially less than buying new."
    },
    {
        "question": "Why is my Philips blender or juicer leaking from the bottom blade assembly?",
        "answer": "Liquid leakage indicates a worn rubber O-ring seal, a cracked blade bearing housing, or loose clutch couplings that our technicians replace with genuine parts."
    },
    {
        "question": "Can FAJ service Philips PerfectCare garment steamers and steam generators?",
        "answer": "Yes, we descale steam boilers, replace high-pressure steam pump solenoids, unclog calc-clean valves, and restore full continuous steam output."
    },
    {
        "question": "Does FAJ provide genuine Philips replacement parts?",
        "answer": "Yes, we exclusively install genuine Philips OEM spare parts, including control boards, thermistors, motor assemblies, and food-safe gaskets covered by warranty."
    },
    {
        "question": "Are pickup and delivery options available for Philips appliances in Dubai?",
        "answer": "Yes, FAJ provides prompt mobile doorstep pickup and safe return delivery for all small and medium Philips household appliances across Dubai."
    }
]
};

// Section 12: Booking Form — MUST BE AT THE VERY END!
export const bookingData = {
  title: "Book Your Philips Kitchen Appliances Service Appointment",
  subtitle: "Fast response, certified technicians, authentic parts, and full warranty.",
  badge: "Easy Online Booking",
  serviceName: "Philips Kitchen Appliance Repair Service",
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
