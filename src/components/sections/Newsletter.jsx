import SectionWrapper from '../common/SectionWrapper';
import Button from '../common/Button';
import './Newsletter.css';

const Newsletter = () => {
  return (
    <SectionWrapper className="newsletter" bgColor="var(--color-bg-green)">
      <div className="newsletter__content">
        <h2 className="newsletter__heading">Subscribe to our newsletter</h2>
        <p className="newsletter__description">
          To make your stay special and even more memorable
        </p>
        <Button variant="dark" className="newsletter__btn">
          Subscribe Now
        </Button>
      </div>
    </SectionWrapper>
  );
};

export default Newsletter;
