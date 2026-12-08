"use client";

import React, { useState, useCallback, useMemo } from 'react';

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

const formatParagraph = (text) => {
  if (!text) return null;
  return text.split(/(\*\*.*?\*\*|<br>)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part === '<br>') return <br key={i} />;
    return part;
  });
};

const PriceCard = () => {
  const [activePopup, setActivePopup] = useState(null);

  const servicesData = useMemo(() => [
    {
      id: 1,
      image: getImageSrc('calloutprice'),
      title: 'AC Inspection Service',
      icon: getImageSrc('accalll'),
      price: 'AED215',
      arrow: getImageSrc('iconreadmore'),
      description: 'Is your AC not cooling your place? Is the AC thermostat broken, or is the fan making strange noises? Give us a call.',
      buyLink: 'https://api.whatsapp.com/send?phone=+971507464712&text=AC%20Call-Out',
      popupTitle: 'AC Call-Out (Technical Inspection) scope of works:',
      sections: [
        {
          items: [
            'Resolving air flow issues',
            'AC thermostat check-up',
            'Refrigerant Level check-up',
            'Rectification of AC power trip',
            'Rectification of AC water leakage',
            'Fixing AC cooling/overcooling issues',
            'Addressing sound problems from the AC',
          ],
        },
        { paragraph: '**Excluded:** <br> Cost for any repair work, procurement cost, cost of any new parts and installation, if required.' },
        { paragraph: '**Terms & Conditions:** <br> *Starting from AED 215 callout fee applies based on the type, capacity of the unit, and location for each diagnosis.' },
      ],
    },
    {
      id: 2,
      image: getImageSrc('calout'),
      warranty: '60 - Days Warranty',
      title: 'Basic AC Cleaning Price',
      icon: getImageSrc('basicaccleaning'),
      price: 'AED190',
      arrow: getImageSrc('iconreadmore'),
      description: 'If your AC has reduced airflow or is leaking water, work quickly. Regularly clean filters and drain to provide efficiency and good air quality.',
      buyLink: 'https://api.whatsapp.com/send?phone=+971507464712&text=Basic%20ACCleaning',
      popupTitle: 'AC Cleaning Service scope of works:',
      sections: [
        {
          items: [
            'AC filter cleaning',
            'AC water leakage',
            'Check AC components',
            'Filter cleaning and replacement',
            'Condenser coil cleaning',
            'AC thermostat check-up',
            'Refrigerant Level check-up',
            'Addressing sound issues from the AC',
          ],
        },
        { paragraph: '**Excluded:** <br> Cost for any repair work, procurement cost, cost of any new parts and installation, if required.' },
        { paragraph: '**Terms & Conditions:** <br> *Starting from AED 190 basic cleaning service charge applies based on the type, capacity of the unit, and location for each diagnosis.' },
      ],
    },
    {
      id: 3,
      image: getImageSrc('maintenanceacc'),
      warranty: '60 - Days Warranty',
      title: 'AC Maintenance Price',
      icon: getImageSrc('acmatrepair'),
      price: 'AED235',
      arrow: getImageSrc('iconreadmore'),
      description: 'Relax and save money by keeping our expert technicians clean and maintain your AC, stopping unnecessary breakdowns.',
      buyLink: 'https://api.whatsapp.com/send?phone=+971507464712&text=AC Maintenance',
      popupTitle: 'AC Maintenance scope of works',
      sections: [
        {
          heading: 'DX Unit AC:',
          items: [
            'Clean the condenser coil',
            'Check, clean and flush the drain line',
            'Check the room and grill temperatures',
            'Check and clean the filters and air valves',
            'Check the vibration pads and vibration isolators',
            'Check the blowers and clean if proper access is available',
            'Check the conditions of contactors, relays, and capacitors',
            'Check temperature controlled thermostat and pressure sensors',
            'Check the electrical points in the outdoor unit and tighten, clean the electrical terminals',
            'Check the insulation on the pipeline, if damaged, recommend for replacement (Additional cost for replacement of insulation)',
          ],
        },
        {
          heading: 'Chiller FCU AC:',
          items: [
            'Check the vibration isolators',
            'Check, clean and flush the drain line',
            'Check the room and grill temperatures',
            'Check and clean the filters and air valves',
            'Check temperature controlled thermostat',
            'Check the functionality of actuator valves',
            'Check the blowers and clean if proper access is available',
            'Check the insulation on the pipeline; if damaged, recommend for replacement (Additional cost for replacement of insulation)',
          ],
        },
        { paragraph: '**Excluded:** <br> Cost for any repair work, procurement cost, cost of any new parts and installation, if required.' },
        { paragraph: '**Terms & Conditions:** <br> *Starting from AED 235 AC Maintenance charge applies based on the type, capacity of the unit, and location for each diagnosis.' },
      ],
    },
  ], []);

  const openPopup = useCallback((id) => {
    setActivePopup(id);
    document.body.style.overflow = 'hidden';
  }, []);

  const closePopup = useCallback(() => {
    setActivePopup(null);
    document.body.style.overflow = 'auto';
  }, []);

  const activeService = activePopup
    ? servicesData.find((s) => s.id === activePopup)
    : null;

  return (
    <section className="ac_service_cards_section cs_py_30 bg-light-gray">
      <div className="container">
        <div className="ac_cards_grid_wrapper">
          {servicesData.map((service) => (
            <div key={service.id} className="ac_service_single_card">
              <div className="ac_card_image_container">
                <img
                  src={service.image}
                  alt={service.title}
                  className="ac_card_main_image"
                  loading="lazy"
                />
              </div>

              <div className="ac_card_content_wrapper">
                <div>
                  
                  <p className="ac_card_warranty_text">{service.warranty}</p>
                </div>

                <div className="ac_card_discount_wrapper">
                  <h3 className="ac_card_service_title">{service.title}</h3>
                </div>
                <div className="ac_card_price_wrapper">
                  <p className="ac_card_price_text">
                    Starting from <span className="ac_card_price_amount">{service.price}</span>
                  </p>
                  <hr className="ac_card_divider_line" />
                </div>
                <p className="ac_card_short_description">{service.description}</p>
                <div className="ac_card_qr_overlay">
                  <img src={service.icon} alt="Service Icon" loading="lazy" />
                </div>
                <div className="ac_card_buttons_row">
                  <a href={service.buyLink} className="ac_card_buy_button">Book Now</a>
                  <button
                    onClick={() => openPopup(service.id)}
                    className="ac_card_readmore_button"
                  >
                    Read More
                    <img className="ac_readmore_arrow" src={service.arrow} alt="Arrow" loading="lazy" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup Modal */}
      {activeService && (
        <div className="ac_popup_overlay" onClick={closePopup}>
          <div className="ac_popup_container" onClick={(e) => e.stopPropagation()}>
            <button className="ac_popup_close_btn" onClick={closePopup}>✕</button>

            <div className="ac_popup_content_wrapper">
              <div className="ac_popup_header_image">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="ac_popup_banner_image"
                />
              </div>

              <div className="ac_popup_body_content">
                <h2 className="ac_popup_main_title">{activeService.popupTitle}</h2>
                <hr className="ac_popup_divider_line" />

                <div className="ac_popup_scrollable_area">
                  {activeService.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="ac_popup_section_block">
                      {section.heading && (
                        <h3 className="ac_popup_section_heading">{section.heading}</h3>
                      )}
                      {section.items && (
                        <ul className="ac_popup_scope_list">
                          {section.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="ac_popup_scope_item">{item}</li>
                          ))}
                        </ul>
                      )}
                      {section.paragraph && (
                        <p className="ac_popup_paragraph_text">
                          {formatParagraph(section.paragraph)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PriceCard;
