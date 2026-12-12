"use client";
import { toTitleCase } from "../../utils/titleCase";


import Link from "next/link";
import { useState, useEffect } from "react";
import SectionTitle from "../Common/SectionTitle";

// Cloudflare CDN Base URL
const CDN = 'https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA';

// Helper function: CDN ya local path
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

const CommentIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const PeopleIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ArrowRightIcon = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill={color} aria-hidden="true">
    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
  </svg>
);

const Blog3 = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/blog.json')
      .then(res => res.json())
      .then(blogs => {
        setData(blogs);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading blogs:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="position-relative">
      <div className="cs_height_80 cs_height_lg_80"></div>
      <div className="container">
        <div className="cs_section_heading cs_style_1 cs_type_1 cs_mb_47">
          <div className="cs_section_heading_left wow fadeInDown">
            <SectionTitle SubTitle="NEWS & UPDATES" Title="" />
          </div>
          <div className="cs_section_heading_right wow fadeInLeft">
            <Link href="/blogs/" prefetch={false} className="cs_btn cs_style_1">
              <span>View all news</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">Loading...</div>
        ) : (
          <div className="row cs_row_gap_30 cs_gap_y_30 justify-content-center">
            {data.slice(0, 3).map((item, i) => (
              <div key={i} className="col-lg-4">
                <div className="cs_post cs_style_1">
                  <Link href={`/blog/${item.slug}/`} prefetch={false} className="cs_post_thumbnail" aria-label={`Read article: ${item.title}`}>
                    <img 
                      src={getImageSrc(item.img)} 
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="cs_post_content_wrapper position-relative">
                    <div className="cs_post_content cs_white_bg">
                      <div className="cs_post_meta_wrapper cs_mb_11">
                        <div className="cs_post_meta">
                          <span className="cs_accent_color"><CommentIcon size={16} /></span>
                          <span className="cs_heading_color">{item.comments || "02"} Comments</span>
                        </div>
                        <div className="cs_post_meta">
                          <span className="cs_accent_color"><PeopleIcon size={16} /></span>
                          <span className="cs_heading_color">{item.admin || "Admin"}</span>
                        </div>
                      </div>
                      <h3 className="cs_fs_20 cs_mb_5">
                        <Link href={`/blog/${item.slug}/`} prefetch={false}>{toTitleCase(item.title)}</Link>
                      </h3>
                      <p className="cs_mb_19">{item.desc}</p>
                      <Link href={`/blog/${item.slug}/`} prefetch={false} className="cs_text_btn cs_style_1 cs_heading_color">
                        <span className="cs_btn_text text-uppercase">Read More</span>
                        <span className="cs_btn_icon cs_center">
                          <ArrowRightIcon size={16} />
                          <ArrowRightIcon size={16} />
                        </span>
                      </Link>
                    </div>
                    <div className="cs_post_date cs_accent_bg cs_fs_18 cs_white_color cs_center position-absolute">
                      {item.date || "10 Oct"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {/* <div className="cs_tyres_shape position-absolute">
          <img 
            src={getImageSrc('blogman')} 
            alt="AC Service"
            loading="lazy"
            decoding="async"
          />
        </div> */}
      </div>
      <div className="cs_height_80 cs_height_lg_80"></div>
    </section>
  );
};

export default Blog3;
