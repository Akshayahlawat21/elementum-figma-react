import SectionWrapper from '../common/SectionWrapper';
import StyledHeading from '../common/StyledHeading';
import './Mission.css';

const Mission = () => {
  return (
    <SectionWrapper className="mission" id="about">
      <div className="mission__content">
        <div className="mission__text">
          <StyledHeading level={2}>
            Tomorrow should be{' '}
            <span className="underline-orange">better than</span>{' '}
            <span className="highlight-green">today</span>
          </StyledHeading>

          <p className="mission__description">
            We are a team of strategists, designers, communicators, researchers.
            We believe that progress only happens when you refuse status quo life.
          </p>
        </div>

        <div className="mission__image">
          <div className="mission__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&h=600&fit=crop&crop=face"
              alt="Professional in suit"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Mission;
