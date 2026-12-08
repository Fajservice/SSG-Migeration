import BreadCumb from "../Components/Common/BreadCumb";

import Testimonial1 from "../Components/Testimonial/Testimonial1";
import data from "../../public/data/testimonial1.json";

const TestimonialsPage = ({}) => {
    // For SEO
    
    
    
    
    
    

    return (
        <>
            <section className="section cs_py_30">
                <div className="container">
                    <h1 className="cs_fs_30 text-center mb-0">Testimonials</h1>
                </div>
            </section>
            <Testimonial1 
                subtitle="What Our Clients Say"
                title="Customer <span>Reviews</span>"
                bgImg="testimonialbg"
                testimonialData={data}
                sectionId="home-testimonials"
            />
        </>
    );
};
export default TestimonialsPage;