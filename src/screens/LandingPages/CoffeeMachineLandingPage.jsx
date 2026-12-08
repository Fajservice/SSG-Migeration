
import CMAppointmentBanner from '../../Components/LandingPages/CMAppoitmentBanner'
import CMBannerCta from '../../Components/LandingPages/CMBannerCta'
import CMBenefits from '../../Components/LandingPages/CMBenifit'
import CMExpress from '../../Components/LandingPages/CMExpress'
import CMFaqs from '../../Components/LandingPages/CMFaqs'
import CMServicesLP from '../../Components/LandingPages/CMServciesLP'
import CMTechincianCarousel from '../../Components/LandingPages/CMTechinicanCarousel'
import CMTestimonial from '../../Components/LandingPages/CMTestimonial'
import CMWhyChooseUs from '../../Components/LandingPages/CMWhyChooseUs'
import WhyChooseUS from '../../Components/WhyChooseUS/ACWhyChooseUs'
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
const CoffeeMachineLandingPage = () => {
  return (<>
    <div>
        <CMBannerCta />
        <CMTechincianCarousel />
        <CMServicesLP />
        <CMAppointmentBanner />
        <CMTestimonial />
        <CMBenefits />
        <CMWhyChooseUs />
        <WhyChooseUS />
        <CMExpress />
        <CMFaqs />
    </div>
    </>
  )
}

export default CoffeeMachineLandingPage