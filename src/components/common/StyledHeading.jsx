import './StyledHeading.css';

/**
 * StyledHeading renders headlines with inline styled words.
 *
 * Usage:
 *   <StyledHeading level={1}>
 *     The <span className="underline-orange">thinkers</span> and{' '}
 *     <span className="highlight-green">status Quo</span>
 *   </StyledHeading>
 *
 * Props:
 *   - level: 1-6 for h1-h6 (default: 2)
 *   - children: JSX with styled spans
 *   - className: optional additional class
 */
const StyledHeading = ({ level = 2, children, className = '' }) => {
  const Tag = `h${level}`;

  return (
    <Tag className={`styled-heading styled-heading--h${level} ${className}`}>
      {children}
    </Tag>
  );
};

export default StyledHeading;
