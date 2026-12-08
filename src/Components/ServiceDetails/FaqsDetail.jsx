"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import Serviceappointemnt from '../../Components/Contact/Serviceappointemnt';
import MaintenanceContract from "../../Components/MaintenanceContract/MaintenanceContract";
import loadBackgroudImages from "../../Components/Common/loadBackgroudImages";
import HeaderForm from "../../Components/Headeform/HeaderForm";
import acdata from "../../../public/data/AcData/AcFaqs/AcRepairFaqs.json";
import washingdata from "../../../public/data/HomeAppData/FAQs/WashingmachineRepairServiceFaqs.json";
import refrigeratordata from "../../../public/data/HomeAppData/FAQs/HomeappRefrigeratorServicefaqs.json";
import dishwasherdata from "../../../public/data/HomeAppData/FAQs/DishwasherRepairFaqs.json";
import robotvacuumdata from "../../../public/data/HomeAppData/FAQs/VacuumCleanerHomeappFaqs.json";
import coffeemachinefaqdata from "../../../public/data/coffeemachinesserviceFaqs.json";
import Accordion from "../../Components/Common/Accordion.jsx";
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
const FaqsDetail = ({ subtitle, title, bgImg }) => {

  subtitle = "Testimonial"
  title = "What our clients say About Us"
  bgImg = getImageSrc('testimonialbg')
  const accordionContentRef = useRef(null);
  const [openItemIndex, setOpenItemIndex] = useState(-1);
  const [firstItemOpen, setFirstItemOpen] = useState(true);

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

  return (
    <>
      <HeaderForm />
      <div className="cs_service_details">

        <section id="faqs" className="content-center section cs_py_30">

          <div className="container">
            <div className="faq_8">
              <div className="responsive-container-block container">
                <div className="responsive-container-block faqheading-bg">
                  <div className="heading-content">
                    <h1 className="text-blk faq-heading">
                      FAQ
                    </h1>
                  </div>
                </div>
                <div className="responsive-container-block dropdown-container-wrapper">
                  <p className="text-blk subheading">
                    Welcome to FAJ Technical Services L.L.C's FAQ section! As a trusted provider of appliance repair and maintenance services in Dubai, UAE, we understand the importance of keeping your home appliances in top condition. Whether you need help with air conditioners, washing machines, refrigerators, dishwashers, robot vacuum cleaners, or coffee machines, our experts are here to assist you. Browse through our FAQs for quick solutions, troubleshooting tips, and maintenance advice to ensure the best performance of your appliances.
                  </p>
                  {(
                    <div className="responsive-container-block box-container">
                      <div className="responsive-cell-block col-lg-6 col-md-6 col-sm-12 col-12">
                        <div className="card gray">
                          <img className="card-img" src={getImageSrc('faqs/ac-faq')} alt="Air Conditioner FAQs" />
                          <p className="text-blk card-head">Air Conditioner (AC) FAQs</p>
                          <p className="text-blk card-text">Troubleshooting & Maintenance Tips</p>
                          <Accordion data={acdata} initialCount={5} />
                        </div>
                      </div>
                      <div className="responsive-cell-block col-lg-6 col-md-6 col-sm-12 col-12">
                        <div className="card">
                          <img className="card-img" src={getImageSrc('faqs/washing-machine-faq')} alt="Washing Machine FAQs" />
                          <p className="text-blk card-head">Washing Machine FAQs</p>
                          <p className="text-blk card-text">Solutions for Common Issues</p>
                          <Accordion data={washingdata} initialCount={4} />
                        </div>
                      </div>
                      <div className="responsive-cell-block col-lg-6 col-md-6 col-sm-12 col-12">
                        <div className="card">
                          <img className="card-img" src={getImageSrc('faqs/refrigerator-faq')} alt="Refrigerator FAQs" />
                          <p className="text-blk card-head">
                            Refrigerator FAQs
                          </p>
                          <p className="text-blk card-text">
                            Cooling, Storage & Repairs
                          </p>
                          <Accordion data={refrigeratordata} initialCount={5} />
                        </div>
                      </div>
                      <div className="responsive-cell-block col-lg-6 col-md-6 col-sm-12 col-12">
                        <div className="card gray">
                          <img className="card-img" src={getImageSrc('faqs/dishwasher-faq')} alt="Dishwasher FAQs" />
                          <p className="text-blk card-head">
                            Dishwasher FAQs
                          </p>
                          <p className="text-blk card-text">
                            Cleaning, Error & Performance Guide
                          </p>
                          <Accordion data={dishwasherdata} initialCount={4} />
                        </div>
                      </div>
                      <div className="responsive-cell-block col-lg-6 col-md-6 col-sm-12 col-12">
                        <div className="card gray">
                          <img className="card-img" src={getImageSrc('faqs/robot-vaccum-cleaner-faq')} alt="Robot Vacuum Cleaner FAQs" />
                          <p className="text-blk card-head">
                            Robot Vacuum Cleaner FAQs
                          </p>
                          <p className="text-blk card-text">
                            Setup & Maintenance Tips
                          </p>
                          <Accordion data={robotvacuumdata} initialCount={5} />
                        </div>
                      </div>
                      <div className="responsive-cell-block col-lg-6 col-md-6 col-sm-12 col-12">
                        <div className="card">
                          <img className="card-img" src={getImageSrc('faqs/coffee-machine-faq')} alt="Coffee Machine FAQs" />
                          <p className="text-blk card-head">
                            Coffee Machine FAQs
                          </p>
                          <p className="text-blk card-text">
                            Brewing & Maintenance Solutions
                          </p>
                          <Accordion data={coffeemachinefaqdata} initialCount={4} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Maintenance Contract */}
        <div className="bg-light-gray cs-py_30">
          <MaintenanceContract />
        </div>
        <section className="section cs_py_30 bg-dark-blue text-light">
          <Serviceappointemnt
          subtitle2="Contact us"
            title2="Book An Appointment"
          />
        </section>
      </div >
    </>
  );
};

export default FaqsDetail;