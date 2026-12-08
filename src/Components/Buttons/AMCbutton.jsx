import Link from "next/link";
const CDN = 'https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA';

const AMCbutton = () => {
    return (
        <div>
            <Link
                href="/services/air-conditioning-repair/ac-annual-maintenance-contract/" prefetch={false}
                className="ac-service-btn"
                aria-label="AC Repair & Services"
            >
                 <img
                  className="ac-amc-btn-content"
                  src={`${CDN}/icon/ac-amc/public`}
                  alt="Get A Quote"
                />
            </Link>

            <style>{`
  .ac-service-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 0px;
    border-radius: 4px;
    text-decoration: none;
    transition: background-color 0.3s ease;
    cursor: pointer;
    border: none;
  }
  
  .ac-service-btn:hover {
    background-color: #142e3a;
    color: #ffffff;
  }
  
  .ac-btn-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 1.2;
  }
  
  .ac-btn-title {
    font-size: 18px;
    font-weight: 700;
    text-transform: uppercase;
  }
  
  .ac-btn-subtitle {
    font-size: 13px;
    font-weight: 400;
  }
  
  .ac-btn-icon {
    flex-shrink: 0;
  }
`}</style>
        </div>
    )
}

export default AMCbutton