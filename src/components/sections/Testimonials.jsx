import SectionWrapper from '../common/SectionWrapper';
import StyledHeading from '../common/StyledHeading';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <SectionWrapper className="testimonials">
      <StyledHeading level={2} className="testimonials__heading">
        <span className="highlight-green">What</span> our customer says{' '}
        <span className="underline-orange">About Us</span>
      </StyledHeading>

      <div className="testimonials__content">
        <div className="testimonials__avatars-left">
          <div className="testimonials__avatar testimonials__avatar--top-left">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face" alt="Customer" />
          </div>
          <div className="testimonials__avatar testimonials__avatar--bottom-left">
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face" alt="Customer" />
          </div>
        </div>

        <div className="testimonials__card">
          <div className="testimonials__quote-mark">&ldquo;</div>
          <p className="testimonials__text">
            Elementum delivered the site within the timeline as they requested.
            In the end, the client found a 50% increase in traffic within days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn&apos;t used, which have also proved
            to be easy to use and reliable.
          </p>
          <div className="testimonials__author">
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=60&h=60&fit=crop&crop=face"
              alt="Sarah M."
              className="testimonials__author-img"
            />
            <div>
              <strong>Sarah M.</strong>
              <span>CEO, TechForward</span>
            </div>
          </div>
        </div>

        <div className="testimonials__avatars-right">
          <div className="testimonials__avatar testimonials__avatar--top-right">
            <img src="https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face" alt="Customer" />
          </div>
          <div className="testimonials__avatar testimonials__avatar--bottom-right">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face" alt="Customer" />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;
