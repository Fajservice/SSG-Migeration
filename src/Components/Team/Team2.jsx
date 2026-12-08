"use client";

import { useEffect, useState } from 'react';
import Link from "next/link";

const Team2 = () => {

    // State for fetched data
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch JSON data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`/Data/team1.json`);
                const teamData = await response.json();
                setData(teamData);
            } catch (error) {
                console.error('Error fetching team data:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <section>
        <div className="cs_height_40 cs_height_lg_40"></div>
        <div className="container">
          <div className="row cs_row_gap_30 cs_gap_y_30">
          {data.map((item, i) => (
            <div key={i} className="col-xl-3 col-sm-6 wow fadeInDown">
              <div className="cs_team cs_style_1 position-relative">
                <div className="cs_team_thumbnail cs_mb_10">
                  <img src={`/${item.img}`} alt="Team Member Image" />
                  <div className="cs_social_btns cs_style_1 cs_white_bg">
                    <Link href={item.linkedin} prefetch={false} className="cs_social_btn cs_center" aria-label="LinkedIn profile"><i className="bi bi-linkedin"></i></Link>
                    <Link href={item.twitter} prefetch={false} className="cs_social_btn cs_center" aria-label="Twitter profile"><i className="bi bi-twitter"></i></Link>
                    <Link href={item.facebook} prefetch={false} className="cs_social_btn cs_center" aria-label="Facebook profile"><i className="bi bi-facebook"></i></Link>
                    <Link href={item.youtube} prefetch={false} className="cs_social_btn cs_center" aria-label="YouTube profile"><i className="bi bi-youtube"></i></Link>
                  </div>
                  <span className="cs_share_btn cs_center">
                  <i className="bi bi-dash"></i>
                    <i className="bi bi-plus"></i>
                  </span>
                </div>
                <div className="cs_team_info">
                  <h3 className="cs_fs_24 cs_semibold mb-0">{item.title}</h3>
                  <p className="cs_accent_color mb-0">{item.desc}</p>
                </div>
                <div className="cs_team_shape position-absolute">
                  <img src="/assets/img/shapes/team_shape_1.svg" alt="Team Shape" />
                </div>
            </div>
          </div>
        ))}
          </div>
        </div>
        <div className="cs_height_40 cs_height_lg_40"></div>
      </section>
    );
};

export default Team2;