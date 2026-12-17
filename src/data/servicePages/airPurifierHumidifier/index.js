// ==========================================================================
// Air Purifier & Humidifier Maintenance Service - Consolidated Page Data
// ==========================================================================

const seoData = {
  title: "Air Purifier Repair and Humidifier Maintenance Service in Dubai",
  description:
    "Get reliable air purifier repair and services in Dubai. FAJ offers deep cleaning, filter changes, sensor fixes, & AMC plans. Book fast and breathe cleaner air.",
  keywords:
    "Air purifier repair Dubai, humidifier repair Dubai, air purifier maintenance service, HEPA filter replacement Dubai, Dyson air purifier repair, Philips air purifier service",
  author: "FAJ Technical Services L.L.C",
  businessName:
    "Air Purifier and Humidifier Maintenance Service Near You in Dubai - FAJ Technical Services L.L.C",
  url: "https://www.fajservices.ae/services/home-appliances-repair/air-purifier-and-humidifier/",
  canonical:
    "https://www.fajservices.ae/services/home-appliances-repair/air-purifier-and-humidifier/",
  image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/fajteam/public",
  serviceType: [
    "Air Purifier Repair",
    "Humidifier Maintenance",
    "HEPA & Carbon Filter Replacement",
    "Air Quality Sensor Calibration",
    "Deep Cleaning & Sanitization",
  ],
  areaServed: ["Dubai", "Sharjah", "Abu Dhabi"],
  breadcrumbs: [
    { name: "Home", url: "https://www.fajservices.ae/" },
    { name: "Services", url: "https://www.fajservices.ae/services/" },
    {
      name: "Home Appliances Repair",
      url: "https://www.fajservices.ae/services/home-appliances-repair/",
    },
    {
      name: "Air Purifier and Humidifier Maintenance",
      url: "https://www.fajservices.ae/services/home-appliances-repair/air-purifier-and-humidifier/",
    },
  ],
};

const contactData = {
  phone: "97143300002",
  phoneDisplay: "+971 4 330 0002",
  whatsapp: "971507464712",
  email: "info@fajservices.ae",
  address: "Warehouse 2, 18B Street, Al Quoz Industrial Area 4, Dubai, UAE",
};

const heroData = {
  id: "air-purifier-hero",
  title: "Air Purifier Repair - Humidifier Maintenance Service Near You in Dubai",
  paragraphs: [
    "Are you experiencing a problem with your air purifier, such as clogged filters, improper placement, or lingering smells and gases?",
    "We offer fast and reliable air purifier repair, humidifier service and dehumidifier maintenance near you in Dubai, UAE",
    "Our certified technicians guarantee quality repairs, and we provide 24/7 online booking for your comfort. Contact our Support Service Center today!",
  ],
  image: {
    id: "home-appliances-repair-new-design-images/air-purifier-service",
    src: "/img/home-appliances-repair-new-design-images/air-purifier-service.webp",
    alt: "Air Purifier Repair - Humidifier Maintenance Service Near You in Dubai",
    position: "center center",
  },
  contentWidth: "52%",
  primaryActionLabel: "Book An Appointment",
};

const pricingData = {
  id: "air-purifier-pricing",
  eyebrow: "TRANSPARENT SERVICE OPTIONS",
  title: "Air Purifier and Humidifier Inspection, Repair & Maintenance Prices",
  description:
    "Choose a starting service based on your air purifier or humidifier unit. Final quotations depend on brand, model, filter type, and required repair work.",
  pricePrefix: "Starting from",
  actionLabel: "Book Now",
  items: [
    {
      badge: "Technical Diagnosis",
      title: "Air Purifier and Humidifier Inspection",
      price: "AED 187",
      description:
        "Is your air purifier or humidifier having a problem with the pre-filter, vent, sensor, control, or bad smell? Call us now for a diagnosis!",
      popup: {
        title: "Air Purifier and Humidifier Inspection scope of work",
        sections: [
          {
            items: [
              "Pre-filter, air vent, and airflow inspection",
              "PM2.5, VOC, and humidity sensor testing",
              "Control panel & power supply fault diagnosis",
              "Bad smell / odor source & filter evaluation",
              "Detailed repair quotation via call, WhatsApp, or email",
            ],
          },
          {
            label: "Excluded",
            text: "Cost of replacement HEPA/carbon filters, spare parts, and doorstep pickup/delivery if requested.",
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 18 workshop technical inspection fee applies based on model and capacity.",
          },
        ],
      },
    },
    {
      badge: "50-Day Warranty",
      title: "Air Purifier and Humidifier Repair Price",
      price: "AED 315",
      description:
        "If you notice a burning smell, no power, an electronic issue, or that your air purifier or humidifier is not working, call now for repair.",
      popup: {
        title: "Air Purifier and Humidifier Repair scope of work",
        sections: [
          {
            items: [
              "Burning smell, short circuit & thermal fuse repair",
              "No power, power supply & main PCB electronic repair",
              "Fan motor bearing servicing or motor replacement",
              "Ultrasonic mist module, float switch & sensor repair",
              "Full safety and continuous run testing",
            ],
          },
          {
            label: "Excluded",
            text: "Cost of proprietary replacement boards or OEM motor assemblies where required.",
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 315 depending on unit size, model, and electronic/motor fault.",
          },
        ],
      },
    },
    {
      badge: "Deep Sanitization",
      title: "Air Purifier and Humidifier Maintenance Price",
      price: "AED 380",
      description:
        "Maintain your air purifier or humidifier regularly with our expert technicians to stop unnecessary breakdowns and save money.",
      popup: {
        title: "Air Purifier and Humidifier Maintenance scope of work",
        sections: [
          {
            items: [
              "Preventive internal chamber & air duct cleaning",
              "Pre-filter wash and HEPA / activated carbon filter replacement",
              "Humidifier water tank, transducer, and wick descaling",
              "Antibacterial sanitization to stop odors and breakdowns",
              "Post-maintenance airflow, mist, and noise check",
            ],
          },
          {
            label: "Excluded",
            text: "Cost of new OEM HEPA or activated carbon filter cartridges.",
          },
          {
            label: "Terms & Conditions",
            text: "*Starting from AED 380; includes preventive cleaning and full performance check.",
          },
        ],
      },
    },
  ],
};

const commonProblemsData = {
  id: "air-purifier-common-problems",
  eyebrow: "COMMON ISSUES WE FIX",
  title: "Common Air Purifier & Humidifier Problems",
  description:
    "If your air purifier or humidifier is showing any of these warning signs, our trained technicians can diagnose and restore peak performance.",
  items: [
    {
      title: "Clogged or Saturated Filters",
      description:
        "Blocked HEPA and activated carbon filters restrict airflow, reduce dust capture, and strain the fan motor.",
    },
    {
      title: "Lingering Odors & Gases",
      description:
        "Musty smells, smoke, or chemical odors caused by expired carbon filters, mold inside ducts, or dirty humidifier tanks.",
    },
    {
      title: "Faulty Air Quality & Humidity Sensors",
      description:
        "Inaccurate PM2.5 readings, stuck indicator lights, or auto-mode failing to adjust fan speed or mist output.",
    },
    {
      title: "Weak Airflow or Noisy Fan Motor",
      description:
        "Worn motor bearings, dust-packed impellers, or failing capacitors causing rattling sounds and poor circulation.",
    },
    {
      title: "Humidifier Not Producing Mist",
      description:
        "Calcified ultrasonic transducers, faulty piezoelectric discs, or blocked mist nozzles from Dubai hard water buildup.",
    },
    {
      title: "Water Leaks & Tank Errors",
      description:
        "Damaged rubber seals, stuck float sensors, or cracked reservoirs causing puddles and false empty-tank alerts.",
    },
    {
      title: "No Power or PCB Faults",
      description:
        "Blown thermal fuses, damaged power adapters, or control board faults preventing the unit from turning on.",
    },
    {
      title: "Display & Wi-Fi Connectivity Issues",
      description:
        "Unresponsive touch panels, filter-reset errors, or smart app pairing failures on modern purifiers.",
    },
  ],
};

const whyChooseUsData = {
  id: "air-purifier-why-choose-us",
  eyebrow: "Why Choose Us",
  title: "Choose the Best Air Purifier and Humidifier Repair Service",
  paragraphs: [
    "Are you looking for reliable and fast air purifier repair and humidifier maintenance services in Dubai? Our certified technicians offer the best air purifier, humidifier, and dehumidifier repair solutions throughout the UAE.",
    "Whether it's an air purifier, humidifier, or dehumidifier, we specialise in quickly and affordably fixing all kinds of issues.",
    "Our air purifier maintenance and humidifier service center is trusted by thousands of customers for its efficiency.",
    "We manage errors, from minor issues to major breakdowns, including false air quality spikes, clogged filters, weak airflow, unpleasant odours, and noisy devices.",
    "Our goal is to effectively maintain your routine for good indoor air quality, which is important for health and well-being, especially as we spend more time indoors than ever.",
  ],
  image: {
    id: "air-purifier-and-humidifier/air-purifier-humidifier-repair-dubai",
    src: "/img/air-purifier-and-humidifier/air-purifier-humidifier-repair-dubai.webp",
    alt: "Choose the Best Air Purifier and Humidifier Repair Service",
  },
};

const processData = {
  id: "air-purifier-process",
  eyebrow: "Easy Process",
  title:
    "How It Works — Easy and Hassle-Free Repair for Air Purifiers and Humidifiers",
  description:
    "At FAJ Technical Services L.L.C, we guarantee a smooth and efficient repair process to get your air purifier and humidifier back to working condition as quickly as possible — across Dubai, Abu Dhabi, and Sharjah.",
  actionLabel: "Book Air Purifier Repair Now",
  actionIcon: "wrench",
  items: [
    {
      icon: "calendar",
      title: "Schedule Your Repair Appointment",
      description:
        "Book your air purifier repair and humidifier service online anytime. Just select your device type, describe the issue, and choose a convenient date and time. It’s fast and hassle-free!",
    },
    {
      icon: "phone",
      title: "Receive Booking Confirmation",
      description:
        "Our team will contact you to confirm the booking details, schedule and provide additional guidance, ensuring everything is set for a smooth repair experience.",
    },
    {
      icon: "wrench",
      title: "Problem Detection and Repair",
      description:
        "Our certified technicians will visit to diagnose and repair your air purifier and humidifier. Most repairs are completed within 48 hours and are guaranteed, depending on the faults.",
    },
  ],
};

const benefitsData = {
  id: "air-purifier-benefits",
  eyebrow: "KEY BENEFITS",
  title: "Benefits of Regular Air Purifier & Humidifier Maintenance in Dubai",
  description:
    "Dubai's fine desert dust and year-round indoor AC usage put heavy load on air purifiers and humidifiers. Routine servicing keeps your indoor environment healthy.",
  items: [
    {
      icon: "shield",
      title: "Cleaner, Allergen-Free Air",
      description:
        "Fresh HEPA filters and sanitized air paths capture fine dust, pollen, pet dander, and airborne bacteria effectively.",
    },
    {
      icon: "bolt",
      title: "Restored Airflow & Quiet Operation",
      description:
        "Dust-free fan blades and lubricated motor bearings deliver strong air circulation without distracting noise.",
    },
    {
      icon: "check",
      title: "Odor & Gas Elimination",
      description:
        "Serviced activated carbon media and clean humidifier tanks remove cooking smells, VOCs, and musty odors.",
    },
    {
      icon: "clock",
      title: "Longer Appliance Lifespan",
      description:
        "Preventing filter clogs and scale buildup protects the motor and ultrasonic transducer from premature burnout.",
    },
    {
      icon: "wrench",
      title: "Lower Energy Consumption",
      description:
        "Clean filters let air pass freely so the fan motor draws less power while maintaining target air quality.",
    },
    {
      icon: "award",
      title: "Balanced Indoor Humidity",
      description:
        "A descaled, calibrated humidifier maintains healthy moisture levels in air-conditioned rooms without white dust.",
    },
  ],
};

const termsData = {
  id: "air-purifier-terms",
  eyebrow: "SERVICE TERMS & WARRANTY",
  title: "Express & Emergency Air Purifier & Humidifier Repair Service Near Me",
  lead: "TERMS & CONDITIONS: *There is a technical inspection fee that applies. Drop off the unit at the FAJ Workshop. The Air Purifier and Humidifier technical inspection price starts from AED 65 and changes based on the capacity, model, and type of unit for each diagnosis. This price does not include repair, replacements, filters, parts, or materials. Doorstep service available: We provide pick-up and drop-off delivery services upon request, and additional costs will apply.",
  paragraphs: [
    "CHOOSE FAJ FOR YOUR PEACE OF MIND",
    "We provide 2-month repair warranty and 3-month parts warranty as standard.",
  ],
};

const faqsData = {
  id: "air-purifier-faqs",
  eyebrow: "HAVE QUESTIONS?",
  title: "Air Purifier & Humidifier Maintenance FAQs",
  description:
    "Answers to common questions about air purifier repair, filter replacement, and humidifier servicing in Dubai.",
  items: [
    {
      question: "What maintenance service does an air purifier require?",
      answer:
        "To keep an air purifier functioning optimally, spend about 15 minutes every few weeks cleaning the exterior and pre-filter and replacing the main filters as scheduled. Regular maintenance improves airflow, reduces energy consumption, and minimises motor strain.",
    },
    {
      question: "How can I tell if an air purifier is functioning properly?",
      answer:
        "You can tell if your air purifier is effective by checking the airflow, inspecting the filter for trapped dust, and observing a decrease in air quality readings or lingering odors after a brief operation.",
    },
    {
      question: "Is it advisable to leave an air purifier running overnight?",
      answer:
        "Leaving an air purifier on all night is generally safe and recommended for maintaining clean indoor air while you sleep, as long as it uses standard mechanical filtration, such as HEPA, instead of generating ozone.",
    },
    {
      question: "Why is my room still dusty even though I have an air purifier?",
      answer:
        "An air purifier only captures dust that enters it; heavier particles fall to the floor and furniture before reaching the filter.",
    },
    {
      question: "How long does it take for an air purifier to clean the air in a room?",
      answer:
        "A properly sized air purifier typically makes a noticeable difference in 20 to 60 minutes, while thoroughly cleaning the room's air may take 1 to 3 hours, or longer if dealing with heavy smoke, odors, or mold.",
    },
    {
      question: "Do air purifiers clean the entire house?",
      answer:
        "A standalone air purifier is effective for small homes or open floor plans, but true whole-house coverage usually requires multiple units or an integrated system within your HVAC ductwork.",
    },
    {
      question: "Is it healthy to sleep with an air purifier running?",
      answer:
        "Yes, it is generally healthy and safe to sleep with an air purifier on, especially if it uses a HEPA filter and does not produce ozone. Running one overnight helps to keep indoor pollutants low while you spend hours in the same room.",
    },
    {
      question: "What are common issues associated with humidifiers?",
      answer:
        "Common humidifier issues include health risks like mold and \"white dust,\" as well as mechanical problems such as leaks, odors, and insufficient mist output.",
    },
    {
      question: "What repair does a humidifier require?",
      answer:
        "A humidifier requires regular cleaning to prevent the growth of mold and bacteria. It's important to develop good habits for using fresh water, as well as to replace filters or pads and perform seasonal repair. The specific cleaning routine will vary based on whether you have a portable room unit or a whole-house system connected to your HVAC.",
    },
    {
      question: "What should I do if my humidifier is not functioning properly?",
      answer:
        "First, check the power, water flow, and control settings. Most humidifier issues are caused by a tank that isn't seated properly, mineral scale blocking parts, or a humidistat that is set too low.",
    },
    {
      question: "How can you tell if your humidifier is functioning properly?",
      answer:
        "You can tell if a humidifier is functioning properly by checking three key indicators: indoor humidity levels, operational sounds and power, and water usage or tank levels.",
    },
    {
      question: "How can you tell if a humidifier needs to be cleaned?",
      answer:
        "You can choose if a humidifier needs cleaning by looking for signs such as musty or sour odors, visible slime or mold, white mineral dust, reduced mist output, or standing water that has been left for a day or two. Even if there are no clear indications, FAJ Technical Services L.L.C recommends cleaning portable humidifiers every three days to prevent microbial buildup.",
    },
    {
      question: "How do I reset my humidifier?",
      answer:
        "To reset most humidifiers, turn it off and unplug it from the wall. Wait 5 to 20 minutes for the sensors or thermal switches to reset. Then, refill or reseat the tank and plug it back in.",
    },
    {
      question: "What are the most common problems that a humidifier can experience?",
      answer:
        "The most common problems with humidifiers include low or no mist output, water leaks, mineral buildup (often called \"white dust\"), odors or mold growth, and unusual noises. Most of these issues can be traced back to dirty filters, hard water scale, improper tank seating, or excessive humidity levels.",
    },
    {
      question: "How do you change the settings on a humidifier?",
      answer:
        "To change the settings on your humidifier, locate its control. This could be a dial or button on a portable unit, a humidistat on your ductwork or wall, or a menu on a smart thermostat. Adjust the mark humidity level up or down as needed. Keep in mind that it may take 24 to 48 hours for changes in humidity levels to fully note in the air, whether for a whole-house system or a room unit.",
    },
    {
      question: "What is the ideal setting for a humidifier?",
      answer:
        "A normal humidifier setting is generally between 30% and 50% relative humidity, with 40% to 45% being the optimal range for everyday comfort.",
    },
    {
      question: "Will a humidifier work when the air conditioning is on?",
      answer:
        "Yes, you can use a humidifier with an air conditioner, but it works best when you carefully manage the humidity levels to prevent the two appliances from conflicting.",
    },
  ],
  cta: {
    title: "Still Need Assistance?",
    description: "Our professional technical team is ready to help!",
    phone: "971507464712",
    phoneDisplay: "+971 50 746 4712",
  },
};

const testimonialsData = {
  id: "air-purifier-reviews",
  eyebrow: "Customer Testimonials",
  title: "What Our Clients Say",
  description:
    "Customer feedback from air purifier, humidifier, and small home appliance repair services across Dubai.",
  items: [
    {
      icon: "award",
      title: "Sarah Al Mansoori",
      subtitle: "Dubai Marina",
      description:
        "FAJ cleaned and repaired our Dyson air purifier after it started showing sensor errors and weak airflow. Works like brand new now!",
    },
    {
      icon: "award",
      title: "Daniel Mathews",
      subtitle: "Jumeirah",
      description:
        "Quick workshop turnaround for our Philips humidifier and air purifier. Transparent inspection fee and great communication on WhatsApp.",
    },
    {
      icon: "award",
      title: "Fatima Hassan",
      subtitle: "Downtown Dubai",
      description:
        "Our Blueair unit had a loud rattling fan and musty odor. The technician deep-cleaned the chamber, replaced the filters, and eliminated the smell completely.",
    },
    {
      icon: "award",
      title: "Rohan Nair",
      subtitle: "Business Bay",
      description:
        "Booked online and used their pickup service for two office air purifiers. Very professional team and fair pricing.",
    },
  ],
};

const blogsData = {
  id: "air-purifier-blogs",
  eyebrow: "NEWS & UPDATES",
  title: "EXPERT APPLIANCE CARE & HOUSEHOLD MAINTENANCE GUIDES",
  description:
    "Helpful insights and maintenance recommendations from Dubai's trusted appliance specialists.",
  items: [
    {
      image: "How-to-Ensure",
      title:
        "How to Ensure a Safe, Successful Installation and Upgradation of Appliances",
      subtitle: "Admin • 5 Comments",
      description:
        "Learn how to ensure safe and successful installation and upgradation of specialized electrical appliances with expert technician guidance.",
      href: "/blog/safe-successful-kitchen-appliance-installation/",
      actionLabel: "Read Article",
    },
    {
      image: "blogs/gas-cooker",
      title: "The Gas Cooker: A Reliable Appliance for Modern Kitchens",
      subtitle: "Admin • 5 Comments",
      description:
        "The gas cooker is well-known and dependable among kitchen appliances. Explore its features, benefits, and safety aspects for modern kitchens.",
      href: "/blog/the-gas-cooker-a-reliable-appliance-for-modern-kitchens/",
      actionLabel: "Read Article",
    },
    {
      image: "How-to-Clean-Your-Oven",
      title: "How to Clean Your Oven: Tips for Domestic and Commercial Kitchens",
      subtitle: "Admin • 5 Comments",
      description:
        "Discover expert tips and proven methods for cleaning appliances, removing tough grease, and keeping equipment in pristine condition.",
      href: "/blog/how-to-clean-your-oven/",
      actionLabel: "Read Article",
    },
  ],
  footer: {
    parts: [
      "Explore more expert tips, appliance maintenance guides, and care advice in our blog. ",
      {
        text: "View All Articles →",
        strong: true,
        href: "/blogs/",
      },
    ],
  },
};

const bookingData = {
  id: "book-service",
  eyebrow: "BOOK YOUR SERVICE",
  title: "Book Air Purifier & Humidifier Service",
  description:
    "Schedule your air purifier repair, deep cleaning, filter replacement, or humidifier maintenance appointment in Dubai.",
  submitLabel: "Book Now",
  successMessage:
    "Your booking details are ready. Continue in the WhatsApp window to send your request.",
  defaultService: "Air Purifier and Humidifier Maintenance",
  locations: ["Dubai", "Sharjah", "Abu Dhabi"],
  fields: {
    name: { label: "Full name", placeholder: "e.g. John Doe" },
    phone: { label: "Phone number (UAE)", placeholder: "e.g. +971 50 123 4567" },
    location: { label: "Service location / city" },
    date: { label: "Preferred appointment date" },
  },
  modal: {
    eyebrow: "Book service / request quote",
    description:
      "Enter your details and continue through WhatsApp to request air purifier or humidifier inspection, cleaning, or repair.",
    submitLabel: "Continue with booking request",
    closeLabel: "Close booking dialog",
  },
  messageGreeting:
    "Hello FAJ Technical Services, I would like to book air purifier / humidifier service:",
  messageLabels: {
    name: "Name",
    phone: "Phone",
    location: "Location",
    date: "Preferred date",
    page: "Page",
  },
};

const brandsData = {
  id: "air-purifier-brands",
  eyebrow: "BRANDS WE SERVICE",
  title:
    "What Brands Do We Deal With for Air Purifier Repair & Humidifier Service?",
  description:
    "We specialise in repairing all major international and local brands of air purifiers, humidifiers, and dehumidifiers.",
  searchLabel: "Search brand",
  searchPlaceholder: "Search air purifier or humidifier brand",
  initialCount: 15,
  items: [
    { name: "Brune B 500" },
    { name: "Dyson" },
    { name: "Gree" },
    { name: "Levoit" },
    { name: "Honeywell" },
    { name: "BROK" },
    { name: "Dreame" },
    { name: "Renon" },
    { name: "Aura Air" },
    { name: "Airmega" },
    { name: "Daikin" },
    { name: "Kalopsia" },
    { name: "Ecor Pro" },
    { name: "Blueair" },
    { name: "Ultrasonic" },
  ],
};

const galleryData = {
  id: "air-purifier-gallery",
  eyebrow: "OUR GALLERY",
  title: "Air Purifier & Humidifier Service Gallery",
  description:
    "A glimpse into our professional air purifier, humidifier, and dehumidifier maintenance, deep cleaning, and repair services in Dubai.",
  showCaptions: false,
  variant: "portrait",
  items: [
    {
      id: "air-purifier-and-humidifier/air-purifier-service-gallery-1",
      src: "/img/air-purifier-and-humidifier/air-purifier-service-gallery-1.webp",
      title: "Air Purifier Inspection & Cleaning",
      alt: "Air purifier inspection and deep cleaning service in Dubai",
      width: 960,
      height: 1280,
    },
    {
      id: "air-purifier-and-humidifier/air-purifier-service-gallery-2",
      src: "/img/air-purifier-and-humidifier/air-purifier-service-gallery-2.webp",
      title: "Filter & Sensor Maintenance",
      alt: "Air purifier filter and sensor maintenance in FAJ workshop",
      width: 960,
      height: 1280,
    },
    {
      id: "air-purifier-and-humidifier/air-purifier-service-gallery-3",
      src: "/img/air-purifier-and-humidifier/air-purifier-service-gallery-3.webp",
      title: "Humidifier Repair & Testing",
      alt: "Humidifier repair and performance testing in Dubai",
      width: 960,
      height: 1280,
    },
  ],
};

export {
  seoData,
  contactData,
  heroData,
  pricingData,
  commonProblemsData,
  whyChooseUsData,
  processData,
  benefitsData,
  brandsData,
  galleryData,
  termsData,
  faqsData,
  testimonialsData,
  blogsData,
  bookingData,
};

const airPurifierHumidifierData = {
  seo: seoData,
  contact: contactData,
  hero: heroData,
  pricing: pricingData,
  commonProblems: commonProblemsData,
  whyChooseUs: whyChooseUsData,
  process: processData,
  benefits: benefitsData,
  brands: brandsData,
  gallery: galleryData,
  terms: termsData,
  faqs: faqsData,
  testimonials: testimonialsData,
  blogs: blogsData,
  booking: bookingData,
};

export default airPurifierHumidifierData;
