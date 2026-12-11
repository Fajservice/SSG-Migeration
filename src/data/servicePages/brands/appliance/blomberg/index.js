// Page Data for Blomberg Appliances Service
// Modernized with Authenticated Copy, Pricing, Testimonials, Full 95-Community Coverage, and Unique Visual Hierarchy
import applianceCoverageLocations from "../../../applianceCoverageLocations.js";

export const seoData = {
  title: "Blomberg Appliance Service Center and Repair Washing Machine",
  description: "FAJ expert in Blomberg home appliances repair, fridge, washing machine, dishwasher, oven, cooker, stove and dryer repair & service near you, Dubai",
  keywords: "Blomberg fridge repair, Blomberg washing machine repair, Blomberg cooker repair, Blomberg oven repair, Blomberg appliances maintenance, Blomberg refrigerator service Dubai, Blomberg dishwasher repair Dubai, Blomberg appliance service Dubai",
  author: "FAJ Technical Services L.L.C",
  businessName: "Blomberg Appliance Service Center and Repair Washing Machine - FAJ Technical Services L.L.C",
  url: "https://www.fajservices.ae/services/home-appliances-repair/brands/blomberg/",
  canonical: "https://www.fajservices.ae/services/home-appliances-repair/brands/blomberg/",
  image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/The-Most-Common-Reasons-for-Appliance-Breakdowns/public",
  serviceType: [
    "Blomberg Washing Machine Repair",
    "Blomberg Refrigerator Repair",
    "Blomberg Fridge Repair",
    "Blomberg Oven Repair",
    "Blomberg Cooker & Stove Repair",
    "Blomberg Dishwasher Service",
    "Blomberg Tumble Dryer Repair",
    "Blomberg Appliance Installation",
    "Blomberg Appliance Annual Maintenance Contract",
  ],
  areaServed: ["Dubai", "Sharjah", "Abu Dhabi"],
  breadcrumbs: [
    {
      name: "Home",
      url: "https://www.fajservices.ae/",
    },
    {
      name: "Services",
      url: "https://www.fajservices.ae/services/",
    },
    {
      name: "Home Appliances Repair",
      url: "https://www.fajservices.ae/services/home-appliances-repair/",
    },
    {
      name: "Brands",
      url: "https://www.fajservices.ae/services/home-appliances-repair/brands/",
    },
    {
      name: "Blomberg",
      url: "https://www.fajservices.ae/services/home-appliances-repair/brands/blomberg/",
    },
  ],
};

export const contactData = {
  phone: "043300002",
  whatsapp: "971507464712",
  email: "info@fajservices.ae",
  address: "Dubai, United Arab Emirates",
};

// Section 1: Hero Data (White Background Brand Placeholder Card, 100% Verbatim Original Copy)
export const heroData = {
  title: "Fast, Reliable Blomberg Home Appliances Repair & Service Near You, Dubai",
  brandBadge: "BLOMBERG APPLIANCE CARE & REPAIR SPECIALISTS",
  brandLogo: "BLOMBERG",
  contentWidth: "50%",
  hideSubtitle: true,
  paragraphs: [
    {
      parts: [
        "If your Blomberg appliance has stopped working, you don't need to replace it. In most cases, getting a professional Blomberg appliance repair in Dubai is faster, more cost-effective, and more reliable than buying a new appliance. At ",
        {
                "text": "FAJ Technical Services L.L.C",
                "strong": true,
                "href": "https://maps.app.goo.gl/soNMACLuaHwdCzKx7",
                "external": true
        },
        " we specialise in repairing Blomberg washing machines, dishwashers, fridges, freezers, and small Blomberg appliances throughout Dubai. Our local expert technicians carry the necessary tools, diagnostic tools, and genuine Blomberg-compatible parts to address most issues on the first visit."
],
    },
  ],
  highlights: [
    {
      icon: "award",
      title: "Established Since 2010",
      description: "Reliability, Diversity, Integrity, and Quality.",
    },
    {
      icon: "shield",
      title: "Workmanship Warranty",
      description: "Comprehensive repair and parts warranty support.",
    },
    {
      icon: "clock",
      title: "Same-Day Response",
      description: "Fast assistance across Dubai & Sharjah.",
    },
  ],
  buttonStyle: "classic",
  showPhone: false,
  showCall: false,
  showWhatsapp: true,
  actions: [
    {
      label: "Book Appointment",
      action: "book",
      variant: "primary",
    },
    {
      label: "WhatsApp Expert",
      action: "whatsapp",
      variant: "outline",
    },
  ],
  image: {
    id: "brandslogo/Blomberg",
    src: "/img/brandslogo/Blomberg.avif",
    alt: "Blomberg Home Appliance Repair and Service in Dubai",
    width: 600,
    height: 400,
    fit: "contain",
    padding: "20px",
    bg: "#ffffff",
    hideOverlay: true,
  },
};

// Section 1.5: Home Appliances Transparent Pricing Cards
export const pricingData = {
  eyebrow: "TRANSPARENT RATES",
  title: "AFFORDABLE HOME APPLIANCES SERVICE PRICING",
  description: "Book certified appliance technicians with transparent starting rates for technical inspection, deep cleaning, and installation across Dubai.",
  actionLabel: "Book Now",
  items: [
    {
      badge: "Technical Diagnosis",
      title: "Inspection / Check-Up Cost",
      price: "AED 173",
      image: "appliance-repair-new-design-images/appliances-repair-service-top",
      actionLabel: "Book Now",
      bookingLabel: "Blomberg Appliance Technical Inspection",
      description: "Just tell us about your faulty appliance, and we will provide a quote for repair / parts. Our technician will arrive at a time that is suitable for you.",
      popup: {
        title: "Inspection / Check-Up Cost Scope of Work",
        sections: [
          {
            items: [
              "Inspection visit fee",
              "Rectification of faults",
              "Cost of minor repair work",
              "Transportation pricing for services",
              "Technical inspection onsite or workshop",
              "Pick-up, drop-off, and reinstallation onsite",
              "A quotation can be provided via call, WhatsApp, or email if needed.",
              "The same call-out fee applies for diagnosing either one or two appliances at the same place."
            ]
          },
          {
            label: "Excluded",
            text: "Cost for any repair work, procurement cost, cost of any new parts and installation, if required."
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 173, callout fee applies based on the type, brand, capacity of the appliance unit, and location for each diagnosis."
          }
        ]
      }
    },
    {
      badge: "50- Days Warranty",
      title: "Appliance Cleaning",
      price: "AED 340",
      image: "The-Most-Common-Reasons-for-Appliance-Breakdowns",
      actionLabel: "Book Now",
      bookingLabel: "Blomberg Appliance Deep Cleaning",
      description: "Book reliable appliance cleaning professionals for your equipment. Our teams offer competitive pricing & limited-time availability across Dubai.",
      popup: {
        title: "Cleaning Appliances Scope of Work",
        sections: [
          {
            heading: "Scope depends on quantities, capacity, type, model, and area:",
            items: [
              "Hob Cleaning",
              "Oven Cleaning",
              "Freezer Cleaning",
              "Gas Range Cleaning",
              "Dishwasher Cleaning",
              "Refrigerator Cleaning",
              "Hood / Chimney Cleaning",
              "Washing Machine Cleaning"
            ]
          },
          {
            label: "Excluded",
            text: "Cost for any repair work, procurement cost, cost of any new parts and installation, if required."
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 340 fee applies based on the Capacity: Based on Type, Model, and Area for each unit."
          }
        ]
      }
    },
    {
      badge: "Professional Setup",
      title: "Home Appliances Installation",
      price: "AED 280",
      image: "dishwasher-repair-service",
      actionLabel: "Book Now",
      bookingLabel: "Blomberg Appliance Professional Installation",
      description: "FAJ expert technicians will provide assistance to install home appliances. Upgrade your kitchen with professional appliance installations!",
      popup: {
        title: "Appliances Installation Scope of Work",
        sections: [
          {
            heading: "Scope depends on quantities, capacity, type, model, and area:",
            items: [
              "Refrigerator Installation",
              "Dish Washer Installation",
              "Electric Cooker Installation",
              "Hood / Chimney Installation",
              "Washing Machine Installation",
              "Built-in Microwave Installation",
              "Built-in Dishwasher Installation"
            ]
          },
          {
            label: "Excluded",
            text: "Costs related to MEP, carpentry, gypsum ceilings, painting, repair work, procurement-related installation parts / materials, and installation as needed."
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 280 fee applies based on the Capacity: Based on Type, Model, and Area for each unit."
          }
        ]
      }
    }
  ]
};

// Section 2: Service Center / Workshop Drop-off Banner (Rendered via ContentCardSection with cards grid)
export const serviceCenterData = {
  title: "Fast and Reliable Appliance Service Center in Dubai",
  subtitle: "WORKSHOP OR ON-SITE INSPECTION",
  tagline: "Same-Day Response Across Dubai",
  cards: [
    {
        "title": "Specialised Blomberg Washing Machine Repair and Service in Dubai",
        "description": "You shouldn't have to face a lack of clean clothes due to a malfunctioning Blomberg washer dryer. Common issues include not powering on or failing to spin. At FAJ Technical Services L.L.C , we handle these problems and also repair faulty displays and timers. Contact us today, and we'll send an expert technician to fix your Blomberg appliance the same day. Replacing a Blomberg washing machine or Blomberg tumble dryer can be expensive, so we aim to extend the lifespan of your Blomberg washing machine repair service in Dubai"
    },
    {
        "title": "Blomberg Fridge Repair and Freezer Service in Dubai",
        "description": "We often overlook the vital role our Blomberg fridge freezers play. If you notice food spoiling quickly or excessive noise. At FAJ, our skilled team is ready to assist you at home. We have experience with Blomberg appliance, and even if your model isn\u2019t listed, we may still have the necessary spare parts. Our goal is to provide same-day for your Blomberg fridge repair and Blomberg freezer service once you reach out to us."
    }
],
};

// Section 3: Inspection and Preventive Care (Rendered as Numbered Cards 01-06)
export const maintenanceImportanceData = {
  title: "Why is Blomberg Appliance Maintenance Service Important in Dubai?",
  subtitle: "PREVENTIVE CARE & RELIABILITY",
  columns: "three",
  items: [
    {
        "number": "01",
        "title": "Blomberg Washing Machine Repair in Dubai",
        "description": "Regular maintenance can extend the lifespan of your washing machine, ultimately saving you money on replacement costs."
    },
    {
        "number": "02",
        "title": "Blomberg Fridge Repair in Dubai",
        "description": "We are fully confident that we can get your Blomberg refrigerator running again in no time."
    },
    {
        "number": "03",
        "title": "Blomberg Stove / Oven Repair in Dubai",
        "description": "Identifying minor issues early helps prevent them from developing into costly repairs."
    },
    {
        "number": "04",
        "title": "Blomberg Dishwasher Repair in Dubai",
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
],
};

// Section 4: Warning Signals / Common Problems (4x2 Numbered Grid)
export const commonProblemsData = {
  title: "The Most Common Problems with Blomberg Appliances",
  subtitle: "SYMPTOMS & ISSUES WE RESOLVE",
  columns: "four",
  items: [
    {
        "number": "01",
        "title": "Blomberg Refrigerator",
        "description": "Common malfunctions of Blomberg refrigerators often involve cooling issues, such as problems with the defrost, fan motor, compressor, or coils."
    },
    {
        "number": "02",
        "title": "Blomberg Dishwasher",
        "description": "Common issues with Blomberg dishwasher include poor cleaning and drying, water leaks, drainage problems, and occasional electrical or PCB failures."
    },
    {
        "number": "03",
        "title": "Blomberg Washing Machine",
        "description": "Blomberg washing machines include drainage problems, leaks, faulty PCBs, and issues with the belt, door switch, or drum spinning."
    },
    {
        "number": "04",
        "title": "Blomberg Tumble Dryer",
        "description": "Blomberg dryers may stop spinning and make noise while failing to dry clothes. Common issues include a faulty heating element or control board."
    },
    {
        "number": "05",
        "title": "Blomberg Cooker / Stove",
        "description": "Common issues with Blomberg stoves include uneven heating and flame problems, such as a broken burner element, faulty switch, or an electric gas malfunction."
    },
    {
        "number": "06",
        "title": "Blomberg Oven",
        "description": "Blomberg ovens often have issues like improper heating, unignited burners, ignition problems in gas models, and faulty knobs or controls."
    },
    {
        "number": "07",
        "title": "Blomberg Freezer",
        "description": "Common Blomberg freezer include frequent water leaks, consistently low ice production, a faulty ice maker, and noticeably reduced cooling efficiency."
    },
    {
        "number": "08",
        "title": "Coffee Machine Problem",
        "description": "There are several possible reasons why water flow in coffee makers, whether drip or single-serve, is often unusually slow or completely absent."
    }
],
};

// Section 5: Services Offered (4 Cards, No Images, Clean Distinctive Icons)
export const servicesOfferedData = {
  title: "HERE ARE THE SERVICES WE OFFER FOR Blomberg APPLIANCES",
  subtitle: "COMPREHENSIVE APPLIANCE SOLUTIONS",
  columns: "four",
  slider: false,
  items: [
    {
        "title": "Blomberg Appliance Installation",
        "description": "Professional installation of various types of Blomberg home appliances ensures optimal performance and efficiency.",
        "icon": "ac-installation",
        "actionText": "Book Installation"
    },
    {
        "title": "Blomberg Appliance Diagnostics",
        "description": "We provide expert diagnostics and eligibility assessments, along with detailed quotes for Blomberg appliance issues.",
        "icon": "diagnostics",
        "actionText": "Book Diagnostics"
    },
    {
        "title": "Blomberg Appliance Repair Service",
        "description": "We provide fast and effective repair services for Blomberg appliances, quickly addressing leaks, electrical issues, and malfunctions. Contact us for details on specific services or any questions you may have!",
        "icon": "ac-repair",
        "actionText": "Book Repair"
    },
    {
        "title": "Blomberg Appliance Annual Maintenance Contract",
        "description": "This contract details the terms for annual maintenance of your Blomberg appliances, ensuring they operate smoothly all year. Enjoy peace of mind with expert care.",
        "icon": "file-check",
        "actionText": "Inquire AMC"
    }
],
};

// Section 6: Key Benefits of Service (Distinct Icons for Each Card)
export const benefitsData = {
  title: "The Benefits of Blomberg Appliances Service Dubai",
  subtitle: "QUALITY ASSURANCE & LONG-TERM PERFORMANCE",
  stats: [
    { value: "2010", label: "SERVING THE UAE SINCE" },
    { value: "7-Day", label: "SUPPORT AVAILABLE" },
  ],
  items: [
    {
        "title": "Ensuring Safety",
        "description": "Regular inspections are vital for preventing electrical faults, gas leaks, and other hazards, ensuring the safety of your premises.",
        "icon": "trust-shield"
    },
    {
        "title": "Optimal Performance",
        "description": "Regular maintenance helps your Blomberg appliances run smoothly and efficiently, delivering the best results every time.",
        "icon": "quality-badge"
    },
    {
        "title": "Lower Energy Bills",
        "description": "Energy-efficient Blomberg appliances lead to monthly savings on utility bills, allowing you to keep more money in your pocket.",
        "icon": "eco-leaf"
    },
    {
        "title": "Saving Money on Repair",
        "description": "Preventive services identify issues early, minimizing breakdowns and repairs while extending the lifespan of Blomberg appliances.",
        "icon": "coins"
    },
    {
        "title": "Extending Appliance Lifespan",
        "description": "Proper maintenance and timely servicing can greatly extend the lifespan of your Blomberg appliances, postponing the need for replacements.",
        "icon": "lifespan"
    },
    {
        "title": "Peace of Mind",
        "description": "Ensuring your Blomberg appliances are functioning well boosts your confidence and reduces the stress of unexpected failures.",
        "icon": "peace-of-mind"
    }
],
};

// Section 7: Why Choose FAJ (Distinct Icons for Each Card)
export const whyChooseUsData = {
  title: "CHOOSE US FOR RELIABLE, EXCEPTIONAL SERVICE TAILORED TO YOUR NEEDS!",
  subtitle: "WHY FAJ TECHNICAL SERVICES IS THE PREFERRED CHOICE",
  columns: "three",
  items: [
    {
        "title": "Reliable, Priority, and Quick",
        "description": "You can count on quick service! Our same-day repairs and next-day service visits ensure your needs are met promptly.",
        "icon": "clock-fast"
    },
    {
        "title": "Feeling Of Calm",
        "description": "With a maintenance contract, you get year-round service to keep your Blomberg appliance running smoothly and reliably.",
        "icon": "heart-hand"
    },
    {
        "title": "You Are in Control",
        "description": "Schedule a day and time for your Blomberg appliance repair in Dubai or Sharjah, allowing a 3-4 hour window for the technician's arrival.",
        "icon": "shield"
    },
    {
        "title": "We Are Experts",
        "description": "We specialise in Blomberg appliance repair, which is why major brands trust us to handle their service and maintenance needs.",
        "icon": "certified-expert"
    },
    {
        "title": "Great Value",
        "description": "Inspection fee includes diagnosis, transport, and reinstallation up to two Blomberg appliances at the same location in Dubai.",
        "icon": "coins"
    },
    {
        "title": "Trustworthy",
        "description": "Our skilled technicians specialise in Blomberg appliances and provide outstanding service across major appliances.",
        "icon": "rosette-check"
    }
],
};

// Section 8: Service Specialization Types (Converted to Responsive 4x2 Cards Grid)
export const repairOverviewData = {
  title: "We specialize in Blomberg appliance services of the following types",
  subtitle: "COMPREHENSIVE MULTI-APPLIANCE EXPERTISE",
  columns: "four",
  items: [
    {
        "title": "Blomberg Washing Machine Repair Near You in Dubai",
        "description": "FAJ is here to support you when things go wrong. We understand that your Blomberg washing machine is essential for daily life, keeping your laundry clean.",
        "icon": "ac-repair"
    },
    {
        "title": "Blomberg Fridge Repair Near You in Dubai",
        "description": "If you are experiencing issues with your Blomberg refrigerator, please contact the FAJ team for same-day Blomberg refrigerator repair service in Dubai.",
        "icon": "snowflake"
    },
    {
        "title": "Blomberg Freezer Repair Near You in Dubai",
        "description": "For Blomberg freezer repair and service in Dubai and Sharjah, our team of qualified technicians is available.",
        "icon": "ice-crusher"
    },
    {
        "title": "Blomberg Home Appliance Service Center Near You",
        "description": "If you are looking for the best repair service for Blomberg washer dryer in Dubai, FAJ is an excellent choice. They are renowned for their outstanding service in repairing Blomberg fridge freezer and are recognized as the leading provider for the repair of Blomberg cooking ranges, stove fixes, induction, cooktop fixes, washing machines repair, and refrigerator repairs in the area.",
        "icon": "certified-expert"
    },
    {
        "title": "Blomberg Dishwasher Repair Near You in Dubai",
        "description": "Your Blomberg dishwasher may need repair or maintenance. For high-quality integrated Blomberg dishwasher repair and service center in Dubai, rely on FAJ.",
        "icon": "droplets"
    },
    {
        "title": "Blomberg Cooking Range and Oven Repair Near You",
        "description": "We offer expert repair services for Blomberg cooking ranges and ovens in Dubai. Our skilled technicians are knowledgeable and experienced in diagnosing and fixing issues with Blomberg refrigerators, dishwashers, dryers, and more.",
        "icon": "settings"
    },
    {
        "title": "Blomberg Dryer Repair and Service Near You",
        "description": "Are you worried about your Blomberg dryer not working properly? Looking for a reliable Blomberg laundry machine company in Dubai? Contact us for same-day service!",
        "icon": "fan"
    },
    {
        "title": "Blomberg Oven Repair Near Me Dubai",
        "description": "If you are looking for the best company for Blomberg oven repairs in Dubai, FAJ is the perfect choice. They are well-known for providing exceptional service for Blomberg oven repairs . FAJ is recognized as the leading service center for Blomberg ovens in the area.",
        "icon": "thermometer-sun"
    }
],
};

// Section 9: Service Coverage Directory (All 95 Dubai Communities)
export const coverageDirectoryData = {
  id: "blomberg-service-coverage",
  eyebrow: "SERVICE COVERAGE",
  title: "We Offer Service for Blomberg Appliances Across Dubai Areas",
  subtitle: "RAPID DISPATCH TO ALL MAJOR COMMUNITIES",
  description: "Prompt Blomberg home appliance repair, maintenance, and installation across all 95 communities in Dubai.",
  searchLabel: "Search service areas",
  searchPlaceholder: "Search Dubai areas...",
  initialCount: 12,
  showAllLabel: "Show All Areas",
  showLessLabel: "Show Less",
  emptyMessage: "No service areas found.",
  items: applianceCoverageLocations,
  communities: applianceCoverageLocations,
};

// Section 10: Verified Customer Testimonials Carousel
export const testimonialsData = {
  id: "blomberg-testimonials",
  eyebrow: "CUSTOMER REVIEWS",
  title: "WHAT OUR CLIENTS SAY ABOUT US",
  description: "Customer feedback from home appliance repair and maintenance services in Dubai.",
  items: [
    {
      icon: "award",
      badge: "5-Star Review",
      title: "Haris M",
      subtitle: "Resident",
      description: "We're facing the issue with our appliance and we reached the correct service centre FAJ done a good job now the machine is working fine thank you team FAJ and technician Que."
    },
    {
      icon: "award",
      badge: "5-Star Review",
      title: "Janson Miller",
      subtitle: "Resident",
      description: "I had my appliance repaired by Q. He was super friendly and knowledgeable and repaired my machine with no problem. I highly recommend FAJ."
    },
    {
      icon: "award",
      badge: "5-Star Review",
      title: "Bassam SH",
      subtitle: "Resident",
      description: "I am very satisfied with their prompt, efficient & cordial service from Technician Abdullah, as he was very professional, on time, responsive and reasonably priced."
    },
    {
      icon: "award",
      badge: "5-Star Review",
      title: "Gintarė Sutkauskaitė",
      subtitle: "Resident",
      description: "Technician was fantastic, fixed both of my machines and been very thorough in explaining what preventative actions to take in the future, highly recommend their service!"
    },
    {
      icon: "award",
      badge: "5-Star Review",
      title: "Alexander Burger",
      subtitle: "Resident",
      description: "Fantastic service! Abdullah and his team member did a great job with their pick up from home and delivery back to home again."
    },
    {
      icon: "award",
      badge: "5-Star Review",
      title: "Dunja Lazovic",
      subtitle: "Resident",
      description: "Fast and reliable services. Our washing machine broke down, the team came same day, gave a clear quote, and completed fast reinstallation without any issues."
    }
  ],
};

// Section 11: FAQs — MUST BE 2nd TO LAST!
export const faqsData = {
  title: "Frequently Asked Questions",
  subtitle: "Everything you need to know about our repair and maintenance services",
  items: [
    {
      question: "When is the best time to have my Blomberg appliance repaired?",
      answer: "When you see a problem, contact our experts right away. If you suspect a problem, such as an appliance not working properly or performing poorly, it may require repair. You don’t have to wait till your appliance breaks to contact our repair service."
    },
    {
      question: "What kinds of Blomberg appliances does FAJ repair, replace, maintain, and install?",
      answer: "Our skilled experts have repaired a wide range of appliances, including freezers, refrigerators, dryers, ovens, stoves, microwaves, washers, dish washers, ranges, and trash compactors."
    },
    {
      question: "What should I do when my Blomberg appliance breaks?",
      answer: "If your appliance suddenly stops working and you’re not sure why, unplug it straight away. To be safe, you should turn off the main power circuit. Wipe up any leaks that may have happened, such as with a refrigerator or washing machine, but turn it off first. It’s critical to fix the problem as soon as possible, so contact our appliance repair Dubai specialist who can respond quickly."
    },
    {
      question: "How long does FAJ take for a Blomberg appliance to be repaired?",
      answer: "Our appliance repair experts can provide an approximate completion time for the job before we start working on it, so you know what to expect. Most minor to moderate issues are resolved on the same day."
    },
    {
      question: "Is it better to repair or replace a Blomberg appliance?",
      answer: "If the repair costs less than half the price of a new one and the appliance isn’t too old, repair it. Otherwise, replace it."
    },
    {
      question: "Is it worth it to repair a Blomberg refrigerator?",
      answer: "Yes, if it’s under 10 years old and the repair isn’t too expensive. Older models with multiple recurring faults may be better replaced."
    },
    {
      question: "How can I improve the life of my Blomberg refrigerator?",
      answer: "Clean the condenser coils regularly, keep door gaskets tight, avoid overloading shelves, set proper cooling temperatures, and ensure the unit is level."
    },
    {
      question: "Why is the Blomberg dishwasher not cleaning or draining properly?",
      answer: "It could be due to clogged filters, blocked spray arms, a worn drain pump, or valve issues. Regular descaling and filter cleaning help prevent problems."
    },
    {
      question: "Do Blomberg ovens and cookers need regular servicing?",
      answer: "Yes, occasional servicing keeps them safe and efficient. Technicians verify gas burner ignition, calibrate thermostats, inspect heating elements, and test door seals."
    },
    {
      question: "Are original Blomberg spare parts used for repairs?",
      answer: "Yes, FAJ prioritizes authentic OEM replacement parts to ensure optimal compatibility, peak efficiency, and long-term durability backed by our comprehensive warranty."
    }
  ],
};

// Section 12: Booking Form — MUST BE AT THE VERY END!
export const bookingData = {
  title: "Book Your Blomberg Appliance Service Appointment",
  subtitle: "Fast response, certified technicians, authentic parts, and full warranty.",
  badge: "Easy Online Booking",
  serviceName: "Blomberg Home Appliance Repair Service",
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
