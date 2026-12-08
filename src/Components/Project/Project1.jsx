"use client";

import Link from "next/link";
import SectionTitle from "../Common/SectionTitle";
import { useEffect, useState } from "react";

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

const ArrowRightIcon = ({ className = '', size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M12 4l1.41 1.41L7.83 11H20v2H7.83l5.58 5.59L12 20l-8-8 8-8z"
      fill="currentColor"
    />
  </svg>
);

const Project1 = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/data/project1.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load JSON");
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="cs_tabs cs_style_1 position-relative">
      <div className="cs_height_80 cs_height_lg_80"></div>
      <div className="container d-flex position-relative">
        <div className="cs_section_heading cs_style_1 cs_type_1">
          <div className="cs_section_heading_left">
            <SectionTitle
              SubTitle="Our Services"
              Title="WE DELIVER EXPERTISE, DEMONSTRATE INTEGRITY"
            />
          </div>
        </div>
        <div className="position-absolute top-0 end-0 d-none d-md-block">
          <ul className="cs_tab_links cs_style_1 cs_heading_color cs_mp_0 wow fadeInDown">
            <li className="active"><Link href="/services/" prefetch={false}>View All Services</Link></li>
          </ul>
        </div>
      </div>
      <div className="cs_height_60"></div>
      <div className="container-fluid p-0">
        <div className="cs_project_area">
          <div className="cs_project">
            <div className="row cs_row_gap_60 cs_gap_y_30">
              {data.map((item, i) => (
                <div key={i} className="col-xl-3 col-md-6 wow fadeInLeft">
                  <div className="cs_card cs_style_2 position-relative">
                    <Link href={item.serviceLink} prefetch={false} className="cs_card_thumbnail position-relative" aria-label={`View project: ${item.title || "Portfolio Project"}`}>
                      <img 
                        src={getImageSrc(item.img)} 
                        alt={item.title || "Portfolio Image"}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="cs_card_info cs_white_bg">
                      <h3 className="cs_card_title cs_fs_20 cs_mb_15">
                        <Link href={item.serviceLink} prefetch={false}>{item.title}</Link>
                      </h3>
                      <p className="cs_card_subtitle">{item.desc}</p>
                      <Link href={item.serviceLink} prefetch={false} className="cs_text_btn cs_style_1 cs_heading_color">
                        <span className="cs_btn_text text-uppercase">Read More</span>
                        <span className="cs_btn_icon cs_center">
                          <ArrowRightIcon size={18} />
                          <ArrowRightIcon size={18} />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="cs_height_80 cs_height_lg_80"></div>
    </section>
  );
};

export default Project1;