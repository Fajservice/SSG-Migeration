import BreadCumb from "../Components/Common/BreadCumb";
import Project3 from "../Components/Project/Project3";
const ProjectPage = () => {
    return (
        <main>
            <BreadCumb
                bgImg="https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/page_heading_1/public"
                Title="Project"
            ></BreadCumb>   
            <h1 className="visually-hidden">Project</h1>
            <Project3 />
        </main>
    );
};

export default ProjectPage;