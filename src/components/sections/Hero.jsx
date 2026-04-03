import SectionWrapper from '../common/SectionWrapper';
import StyledHeading from '../common/StyledHeading';
import './Hero.css';

const Hero = () => {
  return (
    <SectionWrapper className="hero" id="hero">
      <div className="hero__content">
        <div className="hero__text">
          <StyledHeading level={1}>
            The <span className="underline-orange">thinkers</span> and{' '}
            <span className="underline-orange">doers</span> were{' '}
            <span className="highlight-pink">changing</span> the{' '}
            <span className="highlight-green">status Quo</span> with
          </StyledHeading>

          <p className="hero__description">
            We are a team of strategists, designers, communicators, researchers.
            Together, we believe that progress only happens when you refuse to
            play things safe.
          </p>

          <a href="#services" className="hero__read-more">
            Read more
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        <div className="hero__visuals">
          <div className="hero__avatar hero__avatar--1">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face" alt="Team member" />
          </div>
          <div className="hero__avatar hero__avatar--2">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face" alt="Team member" />
          </div>
          <div className="hero__avatar hero__avatar--3">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face" alt="Team member" />
          </div>
          <div className="hero__avatar hero__avatar--4">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face" alt="Team member" />
          </div>
          <div className="hero__avatar hero__avatar--5">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face" alt="Team member" />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Hero;
