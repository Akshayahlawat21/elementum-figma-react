import SectionWrapper from '../common/SectionWrapper';
import StyledHeading from '../common/StyledHeading';
import './Services.css';

const Services = () => {
  return (
    <SectionWrapper className="services" id="services">
      <div className="services__content">
        <div className="services__image">
          <div className="services__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop"
              alt="Team collaborating"
            />
          </div>
        </div>

        <div className="services__text">
          <StyledHeading level={2}>
            <span className="highlight-green">See</span> how we{' '}
            <span className="highlight-green">can</span> help you{' '}
            <span className="underline-orange">progress</span>
          </StyledHeading>

          <p className="services__description">
            We add a layer of fearless insights and action that makers to
            accelerate their progress in areas such as digital, comms and
            social research.
          </p>

          <a href="#" className="services__read-more">
            Read more
            <span className="services__arrow">
              <svg width="80" height="16" viewBox="0 0 80 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 8H76M76 8L68 1M76 8L68 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Services;
