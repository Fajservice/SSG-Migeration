"use client";

import Link from "next/link";
import { useState, useEffect, memo } from "react";
import SectionTitle2 from "../Common/SectionTitle2";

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

const CommentIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

const PeopleIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ArrowRight = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
  </svg>
);

const BlogCard = memo(({ item }) => (
  <div className="col-lg-4">
    <div className="cs_post cs_style_1 cs_type_1">
      <Link href={`/blog/${item.slug}/`} prefetch={false} className="cs_post_thumbnail cs_mb_16 position-relative">
        <img
          src={getImageSrc(item.img)}
          alt={item.title}
          loading="lazy"
          decoding="async"
          width="400"
          height="260"
          style={{ width: '100%', height: 'auto' }}
        />
        <div className="cs_post_date cs_accent_bg cs_fs_18 cs_white_color cs_center position-absolute">
          {item.date || "10 Oct"}
        </div>
      </Link>
      <div className="cs_post_content_wrapper">
        <div className="cs_post_content">
          <div className="cs_post_meta_wrapper cs_mb_11">
            <div className="cs_post_meta">
              <span className="cs_accent_color">{CommentIcon}</span>
              <span className="cs_heading_color">{item.comments || "02"} Comments</span>
            </div>
            <div className="cs_post_meta">
              <span className="cs_accent_color">{PeopleIcon}</span>
              <span className="cs_heading_color">{item.admin || "Admin"}</span>
            </div>
          </div>
          <h3 className="cs_fs_20 cs_mb_5">
            <Link href={`/blog/${item.slug}/`} prefetch={false}>{item.title}</Link>
          </h3>
          <p className="cs_mb_15">{item.shortdesc}</p>
          <Link href={`/blog/${item.slug}/`} prefetch={false} className="cs_text_btn cs_style_1 cs_logo_blue cs_white_color" aria-label={`Read article: ${item.title}`}>
            {ArrowRight}
          </Link>
        </div>
      </div>
    </div>
  </div>
));
BlogCard.displayName = 'BlogCard';

const Blog2 = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/data/acblog.json', { signal: controller.signal })
      .then(res => res.json())
      .then(blogs => setData(blogs.slice(0, 3)))
      .catch(err => { if (err.name !== 'AbortError') console.error('Blog fetch error:', err); });
    return () => controller.abort();
  }, []);

  if (!data.length) return null;

  return (
    <section className="position-relative bg-light-gray cs_py_30">
      <div className="container">
        <div className="cs_section_heading cs_style_11 cs_mb_47 text-center">
          <SectionTitle2 SubTitle="NEWS & UPDATES" Title="" />
        </div>
        <div className="row cs_row_gap_30 cs_gap_y_30 justify-content-center">
          {data.map((item, i) => (
            <BlogCard key={item.slug || i} item={item} />
          ))}
        </div>
        <div className="text-center mt-4">
          <Link href="/blogs/" prefetch={false} className="cs_btn cs_style_1">
            <span>View all Articles</span>
            {ArrowRight}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default memo(Blog2);
