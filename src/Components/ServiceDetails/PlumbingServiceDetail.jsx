"use client";

import ServiceImage from "../Common/ServiceImage";


import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import Serviceappointemnt from '../Contact/Serviceappointemnt';
import CallNowButton from '../Buttons/CallNowButton';
import GetQuoteButton from "../Buttons/GetQuoteButton";
import WhatsappIconButton from "../Buttons/WhatsappIconButton";
import MaintenanceContract from "../MaintenanceContract/MaintenanceContract";
import loadBackgroudImages from "../Common/loadBackgroudImages";
import HeaderForm from "../Headeform/HeaderForm";
import AppliancesAppointmentCol from "../ApplianceCommons/AppliancesAppointmentCol";
import Testimonial1 from "../Testimonial/Testimonial1";

const CDN = 'https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA';

const getImageSrc = (imgPath) => {
  if (!imgPath) return '';
  if (imgPath.startsWith('https')) return imgPath;
  return `${CDN}/${imgPath}/public`;
};
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
  </svg>
);
const EyeSlashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
  </svg>
);

const PlumbingServiceDetail = ({ subtitle, title, reviewsbg }) => {

  // For SEO







  subtitle = "Testimonial"
  title = "What our clients say About Us"
  reviewsbg = getImageSrc('testimonialbg')
  const accordionContentRef = useRef(null);
  const [openItemIndex, setOpenItemIndex] = useState(-1);
  const [firstItemOpen, setFirstItemOpen] = useState(true);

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
          fetch(`/data/PlumbingServiceFAQs.json`),
           fetch(`/data/ElectricalPlumbingServicesTestimonials.json`),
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

  return (
    <>
      <HeaderForm />

      <div className="cs_service_details">

        <section className="section cs_py_30 pb-3">
          <div className="container">
            <h1 className="cs_fs_30">Plumbing Services & Water Pump Repair in Dubai</h1>
            <p className="cs_fs_24">Fast leak detection, pipe repairs, drain unblocking, and water pump servicing across Dubai. <br /> Trusted by homeowners and businesses since 2010 for same-day and emergency plumbing service. It's essential for ensuring both your home or property comfort and your health.</p>

            <div id="get-quote" className=" mt-3">
              <div className="container d-flex justify-content-center align-items-center gap-3 flex-wrap">
                <WhatsappIconButton />
              </div>
            </div>
          </div>
        </section>

        <section className="section cs_py_30 pt-3 pb-5">
          <div className="container">
            <h2 className="cs_fs_24 mb-1 mt-0">Best Plumbing Services &amp; Repair in Dubai</h2>
            <p className="mb-4 text-center">Expert plumbers offering fast repair, preventative maintenance, and a 3-month service warranty</p>
            <div className="row g-3">
              <div className="col-md-6 col-lg-3">
                <div className="p-3 h-100 border rounded-3 bg-light-gray">
                  <h3 className="cs_fs_16 mb-2 mt-0">Emergency Plumbing Response</h3>
                  <p className="small mb-0">Fast troubleshooting for burst pipes, major leaks, and overflowing drains to help protect your property and avoid inflated DEWA water bills.</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="p-3 h-100 border rounded-3 bg-light-gray">
                  <h3 className="cs_fs_16 mb-2 mt-0">In-Stock Replacement Parts</h3>
                  <p className="small mb-0">Thanks to our dedicated warehouse and trusted supplier network, we carry common valves, seals, fittings, and pump components for faster first-visit repairs.</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="p-3 h-100 border rounded-3 bg-light-gray">
                  <h3 className="cs_fs_16 mb-2 mt-0">Preventative Maintenance</h3>
                  <p className="small mb-0">Scheduled plumbing inspections help catch hidden leaks, pressure drops, and worn fixtures before they turn into emergencies.</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="p-3 h-100 border rounded-3 bg-light-gray">
                  <h3 className="cs_fs_16 mb-2 mt-0">3-Month Service &amp; Parts Warranty</h3>
                  <p className="small mb-0">Every repair follows local plumbing regulations and is backed by our 3-month quality warranty on both workmanship and supplied parts.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section cs_py_30 bg-light-gray">
          <div className="container">
            <div className="row gx-md-5">
              <div className="col-md-6">
                <h2 className="cs_fs_24 mb-1 text-left mt-0">Why Choose FAJ Technical Services L.L.C for Plumbing in Dubai?</h2>
                <p className="mb-1">Established in 2010, FAJ Technical Services L.L.C is a licensed maintenance company with hands-on experience in Dubai’s residential and commercial plumbing systems. </p>
                <p className="mb-0">From our base near Umm Suqeim Road (easily accessible from Al Khail Road and Sheikh Zayed Road), we dispatch technicians equipped to resolve issues quickly and prevent costly water waste.</p>
              </div>

              <div className="col-md-6 ">

                <ServiceImage className="bordered-img w-100" src={getImageSrc('technicians-adjusting-water-pressure-pump')} alt="FAJ Technical Services L.L.C" />

              </div>
            </div>

            <AppliancesAppointmentCol />
          </div>
        </section>
        <section className="section cs_py_30 appliances-benifit-sec bg-dark-blue">
          <div className="container">
            <div className="row justify-content-center">
              <h2 className="cs_fs_30 mb-0 text-light">Benefits Of Professional Plumbing Services</h2>
              <p className="mb-2 text-light">Reliable plumbing services can help prevent your day from being a disaster. Choosing a <a href="https://www.instagram.com/fajtechnicalservicesllc/">low cost plumber</a> in Dubai often leads to a compromise on quality, resulting in the need for multiple follow-up visits without a proper solution. This is why you should choose to work with us instead:</p>
              <div className="row gx-3 gy-5 mt-0">
                <div className="col-md-3 mb-2 mt-2">
                  <div className="benifit-box-container pt-2">
                      <h3 className="text-uppercase mb-2 cs_fs_16">Avoid Costly Plumbing Repair Work</h3>
                      <p className="small">Plumbing problems nearly always worsen over time, and the damage can be devastating. Fixing an issue as soon as it is detected can save you money and prevent unnecessary stress.</p>
                    </div>
                </div>
                <div className="col-md-3 mb-2 mt-2">
                    <div className="benifit-box-container pt-2">
                      <h3 className="text-uppercase mb-2 cs_fs_16">Identify The Root Cause</h3>
                      <p className="small">Some issues may be minor, while others indicate hidden factors that require attention. A skilled plumber understands the difference and will go the extra mile to prevent unseen problems.</p>
                  </div>
                </div>
                <div className="col-md-3 mb-2 mt-2">
                    <div className="benifit-box-container pt-2">
                        <h3 className="text-uppercase mb-2 cs_fs_16">Energy Conservation</h3>
                        <p className="small">Swift diagnosis and repair can help you <a href="https://www.dewa.gov.ae/en/consumer/useful-tools/consumer-faqs">avoid DEWA charges for unused water</a>.</p>
                      </div>
                </div>

                <div className="col-md-3 mb-2 mt-2">
                    <div className="benifit-box-container pt-2">
                      <h3 className="text-uppercase mb-2 cs_fs_16">All-Around Peace Of Mind</h3>
                      <p className="small">Whether it’s a dripping tap or a blast pipe, plumbing or water motor pump issues can be very disruptive, no matter their size. To relax in comfort and safety, make sure to have both minor and major problems resolved quickly by the best plumbers in Dubai.</p>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section cs_py_30">
          <div className="container">
            <h2 className="text-center">Most Common Plumbing Problems</h2>
            <div className="row gx-2 gx-lg-3 gy-3 gy-lg-4 justify-content-center">

              <div className="col-12 col-md-4 col-lg-3">
                <div className=" box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Water Dripping Faucets</h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">Constant water dripping wastes water and indicates worn washers, seals, or corroded valve seats.</p>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4 col-lg-3">
                <div className=" box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Blocked Water Drains</h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">Blockages from hair, grease, soap scum, or foreign objects are common reasons for a plumber's visit, whether in the kitchen or bathroom.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4 col-lg-3">
                <div className=" box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Leaky Toilets </h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">A continuously running toilet can waste hundreds of liters daily, usually due to a faulty flapper valve, float, or fill mechanism.</p>
                  </div>
                </div>
              </div>


              <div className="col-12 col-md-4 col-lg-3">
                <div className=" box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Low Water Pressure</h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">Low water pressure can be frustrating and may indicate larger issues, often caused by sediment build-up, pipe corrosion, or hidden leaks.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4 col-lg-3">
                <div className=" box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Bursting Pipes</h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">A significant emergency that can cause extensive damage often result from corrosion or high water pressure.</p>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4 col-lg-3">
                <div className=" box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Issues With The Water Heater</h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">No hot water? It might be due to a faulty thermostat, a heating element issue, or sediment buildup in the tank.</p>

                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4 col-lg-3">
                <div className=" box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Leaking And Dripping Pipes</h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">Leaks usually remain concealed behind walls or ceilings, leading to mold, water damage, and higher utility bills if not addressed promptly.</p>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4 col-lg-3">
                <div className="box-content-container rounded border shadow">
                  <div className="text-center">
                    <h3 className="cs_fs_18 mt-0 mb-0 bg-dark-blue rounded-top text-light py-2 py-md-1">Clogged And Overflowing Toilets</h3>
                  </div>
                  <div className="inner-apcs-feat-desc">
                    <p className="p-2 mb-0">A necessary and urgent issue, often caused by blockages in the trap, offset toilet connector, or main sewer line.</p>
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
        {/* CHOOSE US FOR RELIABLE, EXCEPTIONAL SERVICE TAILORED TO YOUR NEEDS! */}
        <section className="section cs_py_30 bg-light-gray mb-4">
          <div className="container container-md container-sm">
            <h2 className="my-3 why-choose-h2 text-center mb-3">Choose Us For Reliable, Exceptional Service Tailored To Your Needs!</h2>

            <div className="usps align-items-center	">
              {/* <!-- First Column --> */}
              <div className="uspcol col-1">
                <div className="uspitem">
                  <div className="uspicon">
                    <ServiceImage src={getImageSrc('icon/fast-reliable')} alt="Fast, Reliable Service" />

                  </div>
                  <div className="usptext">
                    <h3>Reliable, Priority, And Quick</h3>
                    <p>	You can count on <a href="https://www.instagram.com/fajtechnicalservicesllc/"><b>efficient service</b></a>! Our same-day repair or next-day service visits ensure that your needs are met quickly.</p>
                  </div>
                </div>

                <div className="uspitem">
                  <div className="uspicon">
                    <ServiceImage src={getImageSrc('icon/experts')} alt="We Are Experts" />
                  </div>
                  <div className="usptext">
                    <h3>Feeling Of Calm</h3>
                    <p>With a <Link href="/services/home-appliances-repair/appliances-amc-service/" prefetch={false}> maintenance contract</Link>, you get a full year of service, ensuring your appliance runs smoothly and providing peace of mind.</p>
                  </div>
                </div>


                <div className="uspitem mb-0">
                  <div className="uspicon">
                    <ServiceImage src={getImageSrc('icon/full-control')} alt="FAJ icon service" />
                  </div>
                  <div className="usptext">
                    <h3>You Are In Control</h3>
                    <p>Choose a day and time for your appliance repair in Dubai or Sharjah. With a 3-4 hour window for when our technician will arrive.</p>
                  </div>
                </div>

              </div>

              {/* <!-- Delimit Section --> */}
              <div className="uspdelimit col-2 d-none d-xl-block">
                <ServiceImage className="blue-border-2 w-100 why-choose-img" src={getImageSrc('fajteam-1-new')} alt="FAJ icon service" />
              </div>

              {/* <!-- Second Column --> */}
              <div className="uspcol col-3">
                <div className="uspitem">
                  <div className="uspicon">
                    <ServiceImage src={getImageSrc('icon/value')} alt="FAJ icon service" />
                  </div>
                  <div className="usptext">
                    <h3>We Are Experts</h3>
                    <p>We are experts in appliance repair this is why most major brands trust us to handle their service and maintenance needs.</p>
                  </div>
                </div>
                <div className="uspitem">
                  <div className="uspicon">
                    <ServiceImage src={getImageSrc('icon/confidence-guarantee')} alt="FAJ icon service" />

                  </div>
                  <div className="usptext">
                    <h3>Great Value</h3>
                    <p>Inspection fee includes diagnosis, transport, and reinstallation upto two appliances at the same location in Dubai.</p>
                  </div>
                </div>
                <div className="uspitem mb-0">
                  <div className="uspicon">
                    <ServiceImage src={getImageSrc('icon/trustworthy')} alt="FAJ icon service" />
                  </div>
                  <div className="usptext">
                    <h3>Trustworthy</h3>
                    <p>Our skilled appliance technicians are highly trained, and we provide excellent service for a variety of major brands.</p>
                  </div>
                </div>
              </div>

              {/* <!-- Delimit mobile --> */}
              <div className="col-12 uspdelimit w-100 text-center d-block d-md-none">
                <ServiceImage src={getImageSrc('fajteam')} alt="FAJ icon service" />
              </div>
            </div>
          </div>
        </section>


        {/* Maintenance Contract */}
        <MaintenanceContract />

        {/* testimobial section */}
        {/* {!isLoading && testimonial_data.length > 0 && (
          <Testimonial1
            subtitle="What Our Clients Say"
            title="Customer <span>Reviews</span>"
            bgImg="testimonialbg"
            testimonialData={testimonial_data}
            sectionId="home-testimonials"
          />
        )} */}
         <section className="section cs_py_30 bg-dark-blue text-light">
          <Serviceappointemnt
          subtitle2="Contact us"
            title2="Book An Appointment"
          />

        </section>
        {/* FAQ&apos;s */}
         {/* Faqs */}
        <section className="section cs_py_30">
          <div className="container">
            <h3 className="cs_fs_30">FAQ&apos;s</h3>

            <div className="cs_accordians_wrapper cs_style_1 p-0">

              {data.map((item, index) => (
                <div key={index} className={`cs_accordian cs_style_1 cs_type_1 ${index === openItemIndex ? "active" : ""}`} >
                  <div className="cs_accordian_head" onClick={() => handleItemClick(index)}>
                    <span className="cs_fs_16 cs_semibold mb-0">{item.title}</span>
                    <span className="cs_accordian_toggle">

                      <svg
                         width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`eye-open ${index === openItemIndex ? 'd-none' : ''}`}
                      >
<path d="M8 2V14M2 8H14" stroke="#1E1E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
</svg>

                      {/* Eye Slash */}

                       <svg
                       width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`eye-slash ${index !== openItemIndex ? 'd-none' : ''}`}
                       >
<path d="M2 8H14" stroke="#1E1E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
                    </span>
                  </div>
                  <div className="cs_accordian_body" ref={accordionContentRef}>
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

  );
};

export default PlumbingServiceDetail;