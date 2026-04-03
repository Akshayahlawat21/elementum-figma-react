import SectionWrapper from '../common/SectionWrapper';
import StyledHeading from '../common/StyledHeading';
import './Offerings.css';

const offeringsList = [
  {
    id: 1,
    title: 'Collaborative & partnership',
    tag: 'Multiple element',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop',
  },
  {
    id: 2,
    title: 'We talk about our weight',
    tag: 'US Air force mental',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=200&fit=crop',
  },
  {
    id: 3,
    title: 'Piloting digital confidence',
    tag: 'Content strategy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop',
  },
];

const Offerings = () => {
  return (
    <SectionWrapper className="offerings" id="resources">
      <StyledHeading level={2} className="offerings__heading">
        what we <span className="highlight-green">can</span> offer you!
      </StyledHeading>

      <div className="offerings__list">
        {offeringsList.map((item) => (
          <div key={item.id} className="offerings__item">
            <div className="offerings__item-left">
              <span className="offerings__item-number">0{item.id}</span>
              <div className="offerings__item-info">
                <span className="offerings__item-tag">{item.tag}</span>
                <h3 className="offerings__item-title">{item.title}</h3>
              </div>
            </div>
            <div className="offerings__item-right">
              <div className="offerings__item-image">
                <img src={item.image} alt={item.title} />
              </div>
              <button className="offerings__item-arrow" aria-label={`Learn more about ${item.title}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Offerings;
