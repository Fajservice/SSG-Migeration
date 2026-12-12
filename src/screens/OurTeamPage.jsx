import Brand1 from "../Components/Brand/Brand1";
import Testimonial1 from "../Components/Testimonial/Testimonial1";
import Link from "next/link";

import Team1 from "../Components/Team/Team1";
import Process from "../Components/Process/Process";


const OurTeamPage = () => {


    return (
        <>

            <section className="section cs_py_30">
                <div className="container">
                    <h1 className="cs_fs_30 text-center mb-0">Our Team</h1>
                </div>
            </section>
            <Team1></Team1>
             <Testimonial1
                subtitle="Testimonial"
                title="What our clients say <br> About Us"
                bgImg="testimonialbg"
            ></Testimonial1>
            <Brand1></Brand1>
            <Process></Process>
        </>
    );
};

export default OurTeamPage;