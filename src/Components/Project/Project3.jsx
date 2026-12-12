
import { toTitleCase } from "../../utils/titleCase";
import data from "../../../public/data/project2.json";
import Link from "next/link";

const Project3 = () => {

    return (
        <section className="cs_tabs cs_style_1 position-relative">
        <div className="cs_height_80 cs_height_lg_80"></div>
        <div className="container">
          <div className="cs_cards_grid cs_style_1">
          {data.map((item, i) => (
            <div key={i} className="cs_card cs_style_5 position-relative">
                <div className="cs_card_thumbnail">
                <img src={`/${item.img}`} alt="Portfolio Image" />
                </div>
                <div className="cs_card_info_wrapper cs_heading_bg position-absolute">
                <div className="cs_portfolio_text">
                    <h3 className="cs_fs_20 cs_semibold cs_white_color mb-0"><Link href="/project/project-details" prefetch={false}>{toTitleCase(item.title)}</Link></h3>
                    <p className="cs_white_color mb-0">{item.desc}</p>
                </div>
                <Link href="/project/project-details" prefetch={false} className="cs_text_btn cs_style_1 cs_bold cs_white_color cs_accent_bg" aria-label={`View details for ${item.title}`}>
                    <img src={`/img/icons/arrow_long.svg`} alt="Arrow Icon" />
                </Link>
                </div>
            </div>
            ))}

          </div>
        </div>
        <div className="cs_height_80 cs_height_lg_80"></div>
      </section>
    );
};

export default Project3;