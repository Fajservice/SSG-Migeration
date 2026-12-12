"use client";
import { toTitleCase } from "../../utils/titleCase";


import { useEffect, useState } from "react";
import Link from "next/link";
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

const Services3 = () => {
  const [ServicesPageData, setServicesPageData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/data/ServicesPageContent.json`);
        const data = await response.json();
        setServicesPageData(data);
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
      <section>
        <div className="cs_height_40 cs_height_lg_40"></div>
        <div className="container">
          <div className="row cs_row_gap_30 cs_gap_y_30">
            {ServicesPageData.map((item, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="cs_card cs_style_1">
                  <div className="cs_card_thumbnail">
                    <img src={getImageSrc(item.img)} alt="Service Image" />
                  </div>
                  <div className="cs_card_info cs_white_bg cs_radius_10 text-center">
                    <div className="cs_card_icon cs_center cs_heading_bg cs_mb_22">
                      <img src={getImageSrc(item.icon)} alt="Service Icon" />
                    </div>
                    <h2 className="cs_card_title cs_fs_24 cs_mb_8">
                      <Link href={item.btnLink} prefetch={false}>{toTitleCase(item.title)}</Link>
                    </h2>
                    <p className="cs_card_subtitle cs_mb_18">{item.desc}</p>
                    <Link href={item.btnLink} prefetch={false} className="cs_text_btn cs_style_1 cs_bold cs_heading_color">
                      <span className="cs_btn_text text-uppercase">{item.btnText}</span>
                      <span className="cs_btn_icon cs_center">
                        <i className="bi bi-arrow-right"></i>
                        <i className="bi bi-arrow-right"></i>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="cs_height_40 cs_height_lg_40"></div>
      </section >
    </>
  );
};

export default Services3;