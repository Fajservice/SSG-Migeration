import { useEffect, useRef, useState } from "react";
import { Link, parsePath } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Serviceappointemnt from '../../../Contact/Serviceappointemnt';
import WhatsappIconButton from "../../../Buttons/WhatsappIconButton";
import MaintenanceContract from "../../../MaintenanceContract/MaintenanceContract";

import loadBackgroudImages from "../../../Common/loadBackgroudImages";
import HeaderForm from "../../../Headeform/HeaderForm";
import AppliancesAppointmentCol from "../../../ApplianceCommons/AppliancesAppointmentCol";
import DaiganosisCharges from "../AppliancesLocation/ApplianceSpecialise/Daiganosischarges";
import GetQuoteButton from "../../../Buttons/GetQuoteButton";
import CallNowButton from "../../../Buttons/CallNowButton";
import Testimonial1 from "../../../Testimonial/Testimonial1.jsx";
import PriceCardHomeCat from "../../../Services/homeappliances/PriceCardHomeappCat.jsx";
const CDN = 'https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA';

const getImageSrc = (imgPath) => {
  if (!imgPath) return '';
  if (imgPath.startsWith('https')) return imgPath;
  let variant = 'mobile';
  if (typeof window !== 'undefined') {
    const width = window.innerWidth;
    const realWidth = width;
    if (realWidth > 1200) {
      variant = 'large';
    } else if (realWidth > 768) {
      variant = 'desktop';
    } else if (realWidth > 480) {
      variant = 'tablet';
    } else {
      variant = 'mobile';
    }
  }
  return `${CDN}/${imgPath}/${variant}`;
};
const UnimacWashingMachineRepairDetail = ({ subtitle, title, reviewsbg, titleSeo, description, Author, Keyword, URL, Image }) => {
 // For SEO
 const metatitle = String(titleSeo || "Unimac Washing Machine Repair & Dryer Maintenance Services");
 const metadescription = String(description || "Trusted Unimac washing machine repair services in Dubai, including maintenance contracts for Unimac washer dryers and laundry machines. Contact us");
 const metaAuthor = String(Author || "FAJ Technical Services L.L.C");
 const metaImage = String(Image || "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/The-Most-Common-Reasons-for-Appliance-Breakdowns/public");
 const metaKeyword = String(Keyword || "unimac washing machine repair in Dubai, Unimac dryer repair in Dubai, Unimac washer dryer repair in Dubai, Unimac maintenance in Dubai, Unimac laundry service in Dubai, Unimac Dubai");
 const metaURL = String(URL || "https://www.fajservices.ae/services/home-appliances-repair/brands/unimac/");

 subtitle = "Testimonial"
 title = "What our clients say About Us"
 reviewsbg = getImageSrc('testimonialbg')
 const accordionContentRef = useRef(null);
 const [openItemIndex, setOpenItemIndex] = useState(-1);
 const [firstItemOpen, setFirstItemOpen] = useState(true);
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "name": "Unimac Home Appliances Repair Services in Dubai - FAJ Technical Services L.L.C",
      "image": [
        "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/FajLogo1/public"
      ],
      "url": "https://www.fajservices.ae/services/home-appliances-repair/brands/unimac/",
      "telephone": "+971 4 330 0002",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.2",
        "reviewCount": "607",
        "bestRating": "5"
      },
      "areaServed": [
        { "@type": "City", "name": "Dubai" },
        { "@type": "City", "name": "Sharjah" },
        { "@type": "City", "name": "Abu Dhabi" }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Unimac Home Appliances Repair Services",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "Unimac Appliances Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": { "@type": "Service", "name": "Unimac Washing Machine Repair" }
              },
              {
                "@type": "Offer",
                "itemOffered": { "@type": "Service", "name": "Unimac Dryer Repair" }
              },
              {
                "@type": "Offer",
                "itemOffered": { "@type": "Service", "name": "Unimac Commercial Laundry Repair" }
              },
              {
                "@type": "Offer",
                "itemOffered": { "@type": "Service", "name": "Unimac Other Home Appliance Repairs" }
              }
            ]
          }
        ]
      },
      "review": [
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Narges" },
          "reviewBody": "Mr.Abdullah and Tarin come to fix our built in dishwasher and they were very helpful on the matter. Fixed our issue within 10 mins and also with a reasonable price!",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Stefanie Giersch" },
          "reviewBody": "Thanks to abdullah i can cook and go wild in my kitchen, knowing my dishwasher is set and ready. More importantly, me being german, he arrived as scheduled on time everytime. Friendly, efficient, and my pup stevie was very happy with him. That says alot to me as a dog mom. Thanks abdullah 👌💪🏻",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "GHASIF SAJID" },
          "reviewBody": "I had an excellent experience with FAJ! They came to repair my washing machine and also serviced my AC in The Greens. ABDULLAH was professional, punctual, and explained everything clearly. The washing machine was fixed quickly, and my AC is now running smoothly and cooling much better. Really impressed with their efficiency and customer service. Highly recommend FAJ for reliable home appliance repairs and AC servicing!",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "DUNJA LAZOVIC" },
          "reviewBody": "Fast and reliable services. Our washing machine broke down, the team came same day, on day 2 we got the quote for the repair, approved it, and on day 3 the machine was delivered back to us. Thank you to Mr. Abdullah for fast reinstallation.",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "CHRISTDAI ALBURO" },
          "reviewBody": "I was so pleased with the service I received from FAJ Technical Service. They went above and beyond to help me fix my washing machine! Thanks to Ms. Regina from customer service, she was very helpful and explained what was needed. The team arrived in less than an hour and fixed the machine without any delay. Thank you so much Kazeem from the technician. Highly recommend their quality and fast service! Thank you FAJ! one of my favorites!!! :)",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "KARTHIKA" },
          "reviewBody": "These guys are fast! Came to check my broken washing machine the very same day I messaged them. In a week it was fixed and brought back to me. Abdullah was the one who assisted me and he was very helpful and patient.",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "LEENU JACOB" },
          "reviewBody": "I am very satisfied with the washing machine service. The team responded quickly to my request and identified the problem without delay. The repair was done efficiently, and now the machine is working perfectly. I really appreciate the prompt response and successful service.",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Farah B" },
          "reviewBody": "Abdullah did a great job fixing our fridge. Very professional services.",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "USMAN ALI" },
          "reviewBody": "Abdullah from FAJ did a great job fixing our fridge and washing machine here in Arabian Ranches. He came on time, was super friendly, and got everything working again without any hassle. Really professional but also easy to deal with. If you ever need appliance repairs around the Ranches, I’d definitely recommend calling him!",
          "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
        }
            ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.fajservices.ae/services/home-appliances-repair/brands/unimac/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.fajservices.ae/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://www.fajservices.ae/services/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Home Appliances Repair",
          "item": "https://www.fajservices.ae/services/home-appliances-repair/"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Brands",
          "item": "https://www.fajservices.ae/services/home-appliances-repair/brands/"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Unimac",
          "item": "https://www.fajservices.ae/services/home-appliances-repair/brands/unimac/"
        }
      ]
    }
  ]
}

  // State for fetched data
     const [data, setData] = useState([]);
     const [testimonial_data, setTestimonialData] = useState([]);
     const [isLoading, setIsLoading] = useState(true);
 
     const handleItemClick = index => {
         if (index === openItemIndex) {
             setOpenItemIndex(-1);
         } else {
             setOpenItemIndex(index);
         }
     };
 
     useEffect(() => {
         if (firstItemOpen) {
             setOpenItemIndex(0);
             setFirstItemOpen(false);
         }
     }, [firstItemOpen]);
 
     useEffect(() => {
         loadBackgroudImages();
     }, []);
 
     // Fetch JSON data
     useEffect(() => {
         const fetchData = async () => {
             try {
                 const [faqsResponse, testimonialsResponse] = await Promise.all([
                     fetch(`${import.meta.env.BASE_URL}data/AppliancesData/AppliancesFaqs/AppliancesFaqs.json`),
                     fetch(`${import.meta.env.BASE_URL}data/AppliancesData/AppliancesTestimonial/AppliancesTestimonials.json`)
                 ]);
 
                 const faqsData = await faqsResponse.json();
                 const testimonialsData = await testimonialsResponse.json();
 
                 setData(faqsData);
                 setTestimonialData(testimonialsData);
             } catch (error) {
                 console.error('Error fetching data:', error);
             } finally {
                 setIsLoading(false);
             }
         };
 
         fetchData();
     }, []);
const unimacServicesData = [
     {
      id: 1,
      image: getImageSrc('laundry-equipment-maintenance-service'),
 
      title: 'Inspection / Check-Up Cost',
      icon: getImageSrc('calloutcard'),
      price: 'AED250',
      arrow: getImageSrc('iconreadmore'),
      description: 'Just tell us about your faulty appliance, and we will provide a quote for repair / parts. Our technician will arrive at a time that is suitable for you.',
      buyLink: 'https://api.whatsapp.com/send?phone=+971507464712&text=Home%20Appliances%20Call-Out',
      popupTitle: 'Inspection / Check-Up Cost  scope of work:',
      sections: [
        {
          items: [
            'Inspection visit fee',
            'Rectification of faults',
            'Cost of minor repair work',
            'Transportation pricing for services',
            'Technical inspection onsite or workshop',
            'Pick-up, drop-off, and reinstallation onsite',
            'A quotation can be provided via call, WhatsApp, or email if needed.',
            'The same call-out fee applies for diagnosing either one or two appliances at the same place.'
          ]
        },
        {
          paragraph: '**Excluded:** <br> Cost for any repair work, procurement cost, cost of any new parts and installation, if required.'
        },
        {
          paragraph: '**Terms & Conditions:** <br> *Starting from AED 250, callout fee applies based on the type, brand, capacity of the appliance unit, and location for each diagnosis.'
        },
        
      ]
    },

    {
      id: 2,
      image: getImageSrc('laundry-equipment-repair'),
      warranty: '50- Days Warranty',
      title: 'Appliance Cleaning',
      icon: getImageSrc('cleaningcard'),
      price: 'AED1215',
      arrow: getImageSrc('iconreadmore'),
      description: 'Book reliable appliance cleaning professionals for your equipment. Our teams offer competitive pricing & limited-time availability across Dubai.',
      buyLink: 'https://api.whatsapp.com/send?phone=+971507464712&text=Basic%20Home%20Appliances%20Cleaning',
      popupTitle: 'Cleaning Appliances',
      sections: [
        {
          heading: 'Depending on quantities, capacity, type, model, and area.',
          items: [
            'Hob Cleaning',
            'Oven Cleaning',
            'Freezer Cleaning',
            'Gas Range Cleaning',
            'Dishwasher Cleaning',
            'Refrigerator Cleaning',
            'Hood / Chimney Cleaning',
            'Washing Machine Cleaning',
          ]
        },
        {
          paragraph: '**Excluded:** <br> Cost for any repair work, procurement cost, cost of any new parts and installation, if required.'
        },
         {
          paragraph: '**Terms & Conditions:** <br> *Starting from AED 1215 fee applies based on the Capacity: Based on Type, Model, and Area for each unit.'
        },
      ]
    },

    {
      id: 3,
      image: getImageSrc('dishwasher-repair-service'),

      title: 'Home Appliances Installation',
      icon: getImageSrc('installationcard'),
      price: 'AED365',
      arrow: getImageSrc('iconreadmore'),
      description: 'FAJ expert technicians will provide assistance to install home appliances. Upgrade your kitchen with professional appliance installations!',
      buyLink: 'https://api.whatsapp.com/send?phone=+971507464712&text=Home%20Appliances%20Maintenance',
      popupTitle: 'Appliances Installation',
      sections: [
        {
          heading: 'Depending on quantities, capacity, type, model, and area.',
          items: [
            'Refrigerator Installation',
            'Dish Washer Installation',
            'Electric Cooker Installation',
            'Hood / Chimney Installation',
            'Washing Machine Installation',
            'Built-in Microwave Installation',
            'Built-in Dishwasher Installation',
          ]
        },
        {
          paragraph: '**Excluded:** <br> Costs related to MEP, carpentry, gypsum ceilings, painting, repair work, procurement-related installation parts / materials, and installation as needed.'
        },
        {
          paragraph: '**Terms & Conditions:** <br> *Starting from AED 365 fee applies based on the Capacity: Based on Type, Model, and Area for each unit.'
        },
      ]
    },
  ];
 const settings = {
  dots: false,
  infinite: true,
  speed: 600,
  slidesToShow: 2,
  slidesToScroll: 1,
  arrows: false,
  swipeToSlide: true,
  autoplay: true,
  autoplaySpeed: 5000,
  pauseOnHover: true,

  responsive: [
   {
    breakpoint: 1399,
    settings: {
     slidesToShow: 2,
    }
   },
   {
    breakpoint: 1199,
    settings: {
     slidesToShow: 2,
    }
   }, {
    breakpoint: 768,
    settings: {
     slidesToShow: 1,
    }
   }
  ]
 };


 return (
  <>
   <HelmetProvider>
    <Helmet>
     <title>{metatitle}</title>
     <meta name="description" content={metadescription}></meta>
     <meta name="keywords" content={metaKeyword} />
     <meta name="author" content={metaAuthor} />
     <meta name="robots" content="index, follow" />
     <link rel="canonical" href={metaURL} />
     <meta property="og:type" content="website" />
     <meta property="og:locale" content="en_US" />
     <meta property="og:title" content={metatitle} />
     <meta property="og:description" content={metadescription} />
     <meta property="og:url" content={metaURL} />
     <meta property="og:image" content={metaImage} />

     {/* Twitter Card */}
     <meta name="twitter:card" content="summary_large_image" />
     <meta name="twitter:title" content={metatitle} />
     <meta name="twitter:description" content={metadescription} />
     <meta name="twitter:image" content={metaImage} />
     <script type="application/ld+json">{JSON.stringify(schema)}</script>
     
    </Helmet>
   </HelmetProvider>

   <HeaderForm />

   <div className="cs_service_details">
    {/* intro */}
    <section className="section cs_py_30">
     <div className="container">
      <h1 className="cs_fs_30">Trusted Unimac Washing Machine Repair and Laundry Machine Maintenance Service</h1>

      <p>
       At <a href="https://maps.app.goo.gl/soNMACLuaHwdCzKx7">FAJ Technical Services L.L.C</a>, we provide comprehensive services for UniMac commercial washing machines, dryers, and laundry equipment. Our team specialises in the installation, maintenance, and repair of all UniMac models, including heavy-duty washers, tumble dryers, and stack washer/dryer units, ensuring your laundry operations run smoothly and efficiently.
       <br />
       Whether you require scheduled maintenance or urgent repairs for your hotel, hospital, or commercial laundry facility, our experienced technicians are committed to delivering prompt and practical solutions. Trust us to keep your UniMac laundry equipment performing at its best and enjoy the peace of mind that comes with dependable service. Contact us today!
      </p>

      <div id="get-quote" className=" mt-3">
       <div className="container d-flex justify-content-center align-items-center gap-3 flex-wrap">
        <WhatsappIconButton />
       </div>
      </div>
      {/*  */}
     </div>
    </section>
    <PriceCardHomeCat services={unimacServicesData} />
    {/* Best Home Appliance Service Center */}
    <section className="section cs_py_30 bg-light-gray">
     <div className="container">
      <div className="row gx-md-5 align-items-center">
       <div className="col-md-6">
        <h3 className="cs_fs_24 mb-1">UniMac Washing Machine Repair Service </h3>

        <p className="mb-2">

         We understand the essential role commercial washing machines play in your business operations. That’s why we offer dependable repair and maintenance services for UniMac washers and dryers in Dubai and Sharjah. Our skilled technicians are committed to delivering expert support for all types of UniMac laundry equipment, from heavy-duty washers to high-capacity dryers.
         <br />
         With our professional UniMac washer and dryer repair services, we ensure your commercial laundry machines continue running at peak performance for years to come.
        </p>

        <h3 className="cs_fs_24 mb-1 pt-3 border-small-top">Fast and Reliable UniMac Appliances Service</h3>
        <p className="mb-2">
         At FAJ Technical Services L.L.C, we know that UniMac appliance issues can occur without warning. That’s why our skilled technicians offer dependable UniMac <a href="https://www.fajservices.ae/services/home-appliances-repair/appliances-repair-service/">appliance repair services</a> across Dubai and Sharjah. With our professional support, you can avoid costly replacements and have your laundry equipment restored to peak performance in no time.
        </p>
       </div>

       <div className="col-md-6 ">

        <img className="bordered-img w-100" src={getImageSrc('The-Most-Common-Reasons-for-Appliance-Breakdowns')}  alt="FAJ Technical Services L.L.C" />
       </div>
      </div>
      <AppliancesAppointmentCol></AppliancesAppointmentCol>
     </div>
    </section>

    {/* Why is Appliance Maintenance Service Important in Dubai? */}
    <section className="section cs_py_30">
     <div className="container">

      <h3 className="cs_fs_30">Why is UniMac Appliances Maintenance Service Important in Dubai?</h3>
      <p>
       Washing machine maintenance is vital in Dubai to ensure optimal performance and reliability. Regular servicing of UniMac commercial laundry appliances helps prevent issues and extends the life of your equipment. Here’s why it matters:
      </p>

      <div className="row align-items-center">
       <div className="col-md-6">
        <img className="blue-border" src={getImageSrc('dishwasher-repair-service')}  alt="FAJ Technical Services L.L.C" />
       </div>
       <div className="col-md-6">
        <ul className="mb-0">

         <li> <strong> UniMac Washing Machines Save Energy & Water: </strong> Regular servicing boosts efficiency, reduces energy and water usage, lowers operating costs, and supports eco-friendly laundry operations. </li>
         <li> <strong> Washers and Dryers Prevent Breakdowns: </strong> Routine maintenance detects minor issues in UniMac washer-dryer units before they escalate into major problems and expensive repairs. </li>
         <li> <strong> Commercial Laundry Equipment Improves Efficiency: </strong> For hotels, hospitals, laundromats, and other businesses using UniMac machines, regular servicing ensures smooth operations and minimises downtime. </li>
         <li> <strong> Washing Machines Extend Lifespan: </strong> Proper maintenance reduces wear and tear, keeps parts clean, and helps prevent premature failures, maximising your equipment’s lifespan. </li>
         <li> <strong> Washers Ensure Hygienic Laundry: </strong> Cleaning drums, detergent drawers, and filters regularly prevents mould, odours, and residue, keeping laundry fresh and sanitary. </li>
         <li> <strong> Washer Dryer Safety: </strong> Inspections help identify hazards such as leaks, electrical issues, and overheating, keeping your facility safe. </li>


        </ul>
       </div>
      </div>
     </div>
    </section>

    {/* The Most Common Problems with Home Appliances */}
    <section className="section cs_py_30 bg-light-gray">
     <div className="container">
      <h3 className="text-center">The Most Common Problems with Unimac Home Appliances </h3>
      <div className="row gx-2 gx-lg-3 gy-3 gy-lg-4 justify-content-center">

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0"> Worn or Damaged Hoses</h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           Check the UniMac washer’s drain line and fill hoses for cracks, loose inlet connections, internal leaks, or damaged pipe hoses.
          </p>
         </div>
        </div>
       </div>

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0"> Loose Connections</h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           Ensure all water connections on your UniMac appliance are secure, especially around the water inlet valve or machine inlet.
          </p>
         </div>
        </div>
       </div>

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0">Faulty Door Seals or Gaskets </h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           Inspect the door seals and rubber gaskets of your UniMac washing machine for cracks, wear, or potential water leaks.
          </p>
         </div>
        </div>
       </div>

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0">Faulty Drain Pump </h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           A defective drain pump in your UniMac washer can stop proper water drainage. Inspect it carefully for faults that could affect performance.
          </p>
         </div>
        </div>
       </div>

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0"> Clogged Drain Hose or Pump</h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           Regularly clean your UniMac washing machine’s drain hose and check for blockages in the drain pump or inlet filter.
          </p>
         </div>
        </div>
       </div>

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0"> Loud Noises</h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           Grinding, rumbling, or humming sounds from a UniMac washer may signal problems with the motor, drum spider, or worn bearings.
          </p>
         </div>
        </div>
       </div>

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0"> Drum Doesn’t Rotate</h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           If your UniMac washing machine’s drum won’t spin, the cause might be a faulty PCB, damaged motor, or worn carbon brushes.
          </p>
         </div>
        </div>
       </div>

       <div className="col-12 col-md-4 col-lg-3">
        <div className=" box-content-container rounded border shadow">
         <div className="text-center">
          <h3 className="cs_fs_16 my-0 bg-dark-blue rounded-top text-light py-2 py-md-1 mt-0"> Door & Lid Switch Issues
          </h3>
         </div>
         <div className="inner-apcs-feat-desc">
          <p className="p-2 mb-0">
           A malfunctioning door or lid switch in a UniMac washer can stop the machine from starting or cause it to halt mid-cycle.
          </p>
         </div>
        </div>
       </div>


      </div>

      <div id="get-quote" className="mb-0 mt-3">
       <div className="container d-flex justify-content-center align-items-center gap-3 flex-wrap">
        <WhatsappIconButton />
       </div>
      </div>
     </div>
    </section>



    {/* HERE ARE THE SERVICES WE OFFER FOR HOME APPLIANCES */}
    <section className="section cs_py_30">
     <div className="container">
      <h3 className="cs_fs_30 text-uppercase">HERE ARE THE SERVICES WE OFFER FOR UNIMAC APPLIANCES</h3>

      <div className="row align-items-center">
       <div className="col-xl-6">
        <iframe
         className="bordered-img blue-border"
         width="100%"
         height="350"
         src="https://www.youtube.com/embed/45IUOnKHjKw?si=2x6Q4RPxVZUtOVKy"
         title="YouTube video player"
         frameBorder="0"
         allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
         allowFullScreen
        ></iframe>
       </div>

       <div className="col-xl-6">
        <p className='mb-0'>We specialise in all types of UniMac appliances, including commercial washing machines, dryers, and heavy-duty laundry equipment.</p>
        <p className='mb-0'><strong>Our services include:</strong></p>
        <ul className="cs_list cs_style_ cs_fs_16 cs_mp_ mb-0">
         <li> <strong> UniMac Appliance Installation: </strong> Professional installation of all UniMac commercial laundry machines to ensure peak performance, efficiency, and safety. </li>
         <li> <strong> UniMac Appliance Diagnostics: </strong> We offer expert diagnostics and eligibility assessments, along with detailed quotes for any issues with your UniMac appliances. </li>
         <li> <strong> UniMac Appliance Repair Service: </strong> Our quick and reliable repair services address leaks, electrical faults, and performance issues for your UniMac machines. Contact us for details on specific services or with any questions you may have! </li>
         <li> <strong> UniMac Appliance AMC: </strong> Our annual maintenance contracts ensure your UniMac equipment remains operational throughout the year, minimising downtime and extending its lifespan. </li>

         <p className="mb-0">
          Regular maintenance is essential for keeping your UniMac appliances operating efficiently, performing at their best, and lasting longer.
         </p>
        </ul>
       </div>

      </div>
     </div>
    </section >

    {/* The Benefits Of Appliances Service Dubai */}
    <section className="section cs_py_30 appliances-benifit-sec bg-dark-blue">
     <div className="container">
      <div className="row justify-content-center">
       <h2 className="cs_fs_30 mb-0 text-light">The Benefits of UniMac Appliances Service in Dubai
       </h2>
       <div className="row gx-3 gy-5 mt-0">
        <div className="col-md-4 mb-2">
         <div>
          <div className="benifit-box-container">
           <div className="icon-img-block">
            <img src={getImageSrc('icon/Ensuring-Safety')}  alt="Cooling Efficiency" className="icon-img-block-icon" />
           </div>
           <h3 className="text-uppercase mb-2 cs_fs_16">Ensuring Safety</h3>
           <p className="small">
            Routine checks reduce the risk of electrical faults, gas leaks, and other hazards, keeping your home and family safe.
           </p>
          </div>
         </div>
        </div>
        <div className="col-md-4 mb-2">
         <div>
          <div className="benifit-box-container">
           <div className="icon-img-block">
            <img src={getImageSrc('icon/Optimal-Performance')} alt="Cooling Efficiency" className="icon-img-block-icon" />
           </div>
           <h3 className="text-uppercase mb-2 cs_fs_16">Optimal Performance</h3>
           <p className="small">
            Regular maintenance helps your UniMac appliances run smoothly and efficiently, delivering top performance every time.
           </p>
          </div>
         </div>
        </div>
        <div className="col-md-4 mb-2">
         <div>
          <div className="benifit-box-container">
           <div className="icon-img-block">
            <img src={getImageSrc('icon/Lower-Energy-Bills')}  alt="Cooling Efficiency" className="icon-img-block-icon" />
           </div>
           <h3 className="text-uppercase mb-2 cs_fs_16">Lower Energy Bills</h3>
           <p className="small">
            Energy-efficient UniMac washing machines translate to monthly savings on utility bills, putting more money back in your pocket.
           </p>
          </div>
         </div>
        </div>

        <div className="col-md-4 mb-2">
         <div>
          <div className="benifit-box-container">
           <div className="icon-img-block">
            <img src={getImageSrc('icon/Saving-Money-on-Repair')}  alt="Cooling Efficiency" className="icon-img-block-icon" />
           </div>
           <h3 className="text-uppercase mb-2 cs_fs_16">Saving Money on Repair</h3>
           <p className="small">
            Preventive maintenance catches issues early, reducing the risk of major breakdowns and expensive repair costs.
           </p>
          </div>

         </div>
        </div>
        <div className="col-md-4 mb-2">
         <div>
          <div className="benifit-box-container">
           <div className="icon-img-block">
            <img src={getImageSrc('icon/extending')} alt="Cooling Efficiency" className="icon-img-block-icon" />
           </div>
           <h3 className="text-uppercase mb-2 cs_fs_16">Extending Appliance Lifespan</h3>
           <p className="small">
            Proper care and timely servicing can significantly increase life of your UniMac washer and dryer, delaying the need for replacements.
           </p>
          </div>

         </div>
        </div>

        <div className="col-md-4 mb-2">
         <div>
          <div className="benifit-box-container">
           <div className="icon-img-block">
            <img src={getImageSrc('icon/Peace-of-Mind')}  alt="Cooling Efficiency" className="icon-img-block-icon" />
           </div>
           <h3 className="text-uppercase mb-2 cs_fs_16">Peace of Mind</h3>
           <p className="small">
            Knowing your UniMac laundry equipment is in top condition gives you confidence and removes the stress of unexpected failures.
           </p>
          </div>
         </div>
        </div>
       </div>
      </div>
     </div>
    </section>



    {/* CHOOSE US FOR RELIABLE, EXCEPTIONAL SERVICE TAILORED TO YOUR NEEDS! */}
    <section className="section cs_py_30">
     <div className="container container-md container-sm">
      <h2 className="my-3 why-choose-h2 text-center mb-3">CHOOSE US FOR RELIABLE, EXCEPTIONAL SERVICE TAILORED TO YOUR NEEDS!</h2>

      <div className="usps align-items-center	">
       {/* <!-- First Column --> */}
       <div className="uspcol col-1">
        <div className="uspitem">
         <div className="uspicon">
          <img src={getImageSrc('icon/fast-reliable')}  alt="Fast, Reliable Service" />

         </div>
         <div className="usptext">
          <h3>Reliable, Priority, and Quick</h3>
          <p>	You can count on <a href="https://www.instagram.com/fajtechnicalservicesllc/"><b>efficient service</b></a>! Our same-day repair or next-day service visits ensure that your needs are met quickly.</p>
         </div>
        </div>

        <div className="uspitem">
         <div className="uspicon">
          <img src={getImageSrc('icon/experts')}  alt="We Are Experts" />
         </div>
         <div className="usptext">
          <h3>Feeling Of Calm</h3>
          <p>With a <Link to="/services/home-appliances-repair/appliances-amc-service/"> maintenance contract</Link>, you get a full year of service, ensuring your appliance runs smoothly and providing peace of mind.</p>
         </div>
        </div>


        <div className="uspitem mb-0">
         <div className="uspicon">
          <img src={getImageSrc('icon/full-control')}  alt="FAJ icon service" />
         </div>
         <div className="usptext">
          <h3>You Are in Control</h3>
          <p>Choose a day and time for your UniMac appliance repair in Dubai or Sharjah, with a 3-4 hour window for technician arrival.</p>
         </div>
        </div>

       </div>

       {/* <!-- Delimit Section --> */}
       <div className="uspdelimit col-2 d-none d-xl-block">
        <img className="blue-border-2 w-100 why-choose-img" src={getImageSrc('fajteam-1-new')}  alt="FAJ icon service" />
       </div>

       {/* <!-- Second Column --> */}
       <div className="uspcol col-3">
        <div className="uspitem">
         <div className="uspicon">
          <img src={getImageSrc('icon/value')} alt="FAJ icon service" />
         </div>
         <div className="usptext">
          <h3>We Are Experts</h3>
          <p>We are experts in UniMac appliance repair. This is why most major brands trust us to handle their service and maintenance needs.</p>
         </div>
        </div>
        <div className="uspitem">
         <div className="uspicon">
          <img src={getImageSrc('icon/confidence-guarantee')} alt="FAJ icon service" />

         </div>
         <div className="usptext">
          <h3>Great Value</h3>
          <p>Inspection fee includes diagnosis, transport, and reinstallation up to two UniMac appliances at the same location in Dubai.</p>
         </div>
        </div>
        <div className="uspitem mb-0">
         <div className="uspicon">
          <img src={getImageSrc('icon/trustworthy')} alt="FAJ icon service" />
         </div>
         <div className="usptext">
          <h3>Trustworthy</h3>
          <p>Our skilled UniMac appliance technicians are highly trained, and we provide excellent service for a variety of major brands.</p>
         </div>
        </div>
       </div>

       {/* <!-- Delimit mobile --> */}
       <div className="col-12 uspdelimit w-100 text-center d-block d-md-none">
        <img src={getImageSrc('fajteam')}  alt="FAJ icon service" />
       </div>
      </div>
     </div>
    </section>

    {/* We are specialise in Appliances services for the following brands */}
    <section className="section cs_py_30 bg-light-gray mb-4">
     <div className="container">
      <DaiganosisCharges
       appliancebrand=" UNIMAC APPLIANCE"
       feeRange="ranging from AED 157 to 280"
      />
      <h3>We specialize in  UNIMAC APPLIANCE services of the following types</h3>
      <div className="row">
       <div className="col-12">
        <p className="mb-0"> <strong> UniMac Top-Load Washing Machines: </strong> If your UniMac top-load washer is giving you trouble, the expert technicians at FAJ provide reliable repairs to keep your laundry routine running smoothly. </p>
        <p className="mb-0"> <strong> UniMac Front-Load Washing Machines: </strong> Our team at FAJ understands the unique mechanics of UniMac front-load washers. We deliver prompt, efficient repairs to keep your operations uninterrupted. </p>
        <p className="mb-0"> <strong> UniMac Electric Dryers: </strong> Facing issues with your UniMac electric dryer? FAJ offers quick diagnostics and effective repairs to restore peak performance. </p>
        <p className="mb-0"> <strong> UniMac Gas Dryers: </strong> For UniMac gas dryers, our experienced FAJ technicians ensure safe and efficient repair and maintenance services so your equipment runs reliably. </p>
        <p className="mb-0"> <strong> UniMac Stacked Washer-Dryer Units: </strong> If your stacked unit isn’t functioning correctly, FAJ provides specialised repair services to keep these space-saving machines operating efficiently. </p>
        <p className="mb-0"> <strong> UniMac Commercial Washers: </strong> At FAJ, we understand downtime costs money. Our fast and dependable commercial washer repairs minimise disruptions to your business. </p>
        <p className="mb-0"> <strong> UniMac Commercial Dryers: </strong> Just like our washer service, FAJ ensures your UniMac commercial dryers are running at maximum efficiency to handle heavy workloads. </p>
        <p className="mb-0"> <strong> Coin & Card Operated Laundry Machines: </strong> FAJ delivers responsive repair services for UniMac coin and card-operated machines, ensuring user convenience and smooth operation. </p>
        <p className="mb-0"> <strong> Multi-Housing Laundry Equipment: </strong> Managing multi-housing laundry facilities? FAJ keeps your UniMac equipment in top shape for consistent performance. </p>
        <p className="mb-0"> <strong> Industrial Laundry Systems: </strong> We service UniMac industrial laundry systems with prompt, effective solutions to reduce downtime and maintain operational flow.
         <br />
         For all UniMac appliance needs, trust FAJ for expert repairs, professional installations, and ongoing maintenance tailored to your requirements.</p>

        <h4 className="mt-3">WE OFFER SERVICE FOR UNIMAC APPLIANCES IN THE DUBAI AREA</h4>
        <p>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/business-bay/">Business Bay</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-marina/">Dubai Marina</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/palm-jumeirah/">Palm Jumeirah</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-hills-estate/">Dubai Hills Estate</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/damac-hills/">Damac Hills</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/al-barari/">Al Barari</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/al-barsha/">Al Barsha</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/al-safa/">Al Safa</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/arabian-ranches/">Arabian Ranches</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-silicon-oasis/">Dubai Silicon Oasis</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-investments-park/">Dubai Investments Park</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dip/">DIP</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-production-city/">Dubai Production City</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/impz/">IMPZ</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-sports-city/">Dubai Sports City</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-studio-city/">Dubai Studio City</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jbr/">JBR</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jumeirah-beach-residence/">Jumeirah Beach Residence</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jlt/">JLT</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jumeirah-lake-towers/">Jumeirah Lake Towers</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jvc/">JVC</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jumeirah-village-circle/">Jumeirah Village Circle</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jvt/">JVT</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jumeirah-village-triangle/">Jumeirah Village Triangle</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jebel-ali-village/">Jebel Ali Village</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jumeirah/">Jumeirah</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/jumeirah-golf-estates/">Jumeirah Golf Estates</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/the-meadows/">Meadows</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/dubai-motor-city/">Motor City</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/town-square/">Town Square</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/air-conditioning-repair/coverage-area/emirates-hills/">Emirates Hills</a>
         <span>&nbsp;|&nbsp;</span>

         <a href="https://www.fajservices.ae/services/home-appliances-repair/coverage-area/umm-suqeim/">Umm Suqeim</a>

        </p>

       </div>
      </div>

      <div id="get-quote" className=" mt-3">
       <div className="container d-flex justify-content-center align-items-center gap-3 flex-wrap">
        <GetQuoteButton />
        <CallNowButton />
       </div>
      </div>

     </div>
    </section>



    {/* Maintenance Contract */}
    <MaintenanceContract />
    {/* testimobial section */}
    <Testimonial1
          subtitle="What Our Clients Say"
          title="Customer <span>Reviews</span>"
          bgImg={reviewsbg}
          testimonialData={testimonial_data}
          sectionId="home-testimonials"
        />

    <section className="section cs_py_30 bg-dark-blue text-light">
          <Serviceappointemnt
          
      subtitle2="Contact us"
      title2="Book An Appointment"
     ></Serviceappointemnt>

    </section>
{/* FAQ&apos;s */}
<section className="section cs_py_30">
					<div className="container">
						<h3 className="cs_fs_30">FAQ&apos;s</h3>

      <div className="cs_accordians_wrapper cs_style_1 p-0">

       {data.map((item, index) => (
        <div key={index} className={`cs_accordian cs_style_1 cs_type_1 ${index === openItemIndex ? "active" : ""}`} >
         <div className="cs_accordian_head" onClick={() => handleItemClick(index)}>
          <span className="cs_fs_16 cs_semibold mb-0">{item.title}</span>
          <span className="cs_accordian_toggle">
           <i className="bi bi-eye text-light"></i>
           <i className="bi bi-eye-slash text-light"></i>
          </span>
         </div>
         <div className="cs_accordian_body" ref={accordionContentRef}>
          {/* <p className="mb-0">{item.desc.replace(/\n/g, '<br>')}</p> */}
          <p className="mb-0"
           dangerouslySetInnerHTML={{ __html: item.desc.replace(/\n/g, '<br>') }}
          ></p>
         </div>
        </div>
       ))}

      </div>
     </div>
    </section>

    

   </div >
  </>
 )
}

export default UnimacWashingMachineRepairDetail;
