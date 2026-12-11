import ServiceImage from "../../Components/Common/ServiceImage";
import { CLOUDFLARE_IMAGE_DELIVERY_URL } from "../../utils/cloudflareImages";

export const IntegeratedApplianceIcon = ({ className = 'mobile-nav', size = 47 }) => (<ServiceImage src={`${CLOUDFLARE_IMAGE_DELIVERY_URL}/d3f0da32-12dc-4f35-d69e-2c3e627f4100/public`} alt="Integrated Appliance" className={className} width={size} height={size} sizes={`${size}px`} loading="lazy" />);
