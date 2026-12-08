"use client";

import { useEffect, useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import Link from "next/link";

const Project2 = () => {

    // State for fetched data
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch JSON data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`/Data/project2.json`);
                const projectData = await response.json();
                setData(projectData);
            } catch (error) {
                console.error('Error fetching project data:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <section className="cs_tabs cs_style_1 position-relative">
        <div className="cs_height_80 cs_height_lg_80"></div>
        <div className="container">
          <div className="cs_section_heading cs_style_1 cs_type_1">
            <div className="cs_section_heading_left">
                <SectionTitle
                    SubTitle="Popular Project"
                    Title="Where Your Car Gets Pride the Best Care"               
                />
            </div>
          </div>
          <ul className="cs_tab_links cs_style_1 cs_type_2 cs_heading_color cs_mp_0 wow fadeInUp">
            <li className="active"><Link href="/project" prefetch={false}>View All Project</Link></li>
          </ul>
          <div className="cs_height_60"></div>
          <div className="cs_portfolio_body">
            <div className="cs_portfolio ">
              <div className="cs_cards_grid cs_style_1">
              {data.map((item, i) => (
                <div key={i} className="cs_card cs_style_5 position-relative">
                  <div className="cs_card_thumbnail">
                    <img src={`/${item.img}`} alt="Portfolio Image" />
                  </div>
                  <div className="cs_card_info_wrapper cs_heading_bg position-absolute">
                    <div className="cs_portfolio_text">
                      <h3 className="cs_fs_20 cs_semibold cs_white_color mb-0"><Link href="/project/project-details" prefetch={false}>{item.title}</Link></h3>
                      <p className="cs_white_color mb-0">{item.desc}</p>
                    </div>
                    <Link href="/project/project-details" prefetch={false} className="cs_text_btn cs_style_1 cs_bold cs_white_color cs_accent_bg" aria-label={`View details for ${item.title}`}>
                      <img src="img/icons/arrow_long.svg" alt="Arrow Icon" />
                    </Link>
                  </div>
                </div>
                ))}
              </div>
            </div>

          </div>
        </div>
        <div className="cs_height_80 cs_height_lg_80"></div>
        <div className="cs_height_70 cs_height_lg_80"></div>
      </section>
    );
};

export default Project2;