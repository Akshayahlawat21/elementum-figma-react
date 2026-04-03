import './SectionWrapper.css';

const SectionWrapper = ({ children, className = '', id = '', bgColor = '' }) => {
  const style = bgColor ? { backgroundColor: bgColor } : {};

  return (
    <section
      className={`section-wrapper ${className}`}
      id={id}
      style={style}
    >
      <div className="section-wrapper__inner">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
