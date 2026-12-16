import { Link, useLocation } from 'react-router-dom';
import { scrollToSection } from './motion';

// Links to a section of the home page. On the home page it glides there; elsewhere it routes home first.
export default function SectionLink({ hash, children, onClick, ...rest }) {
  const { pathname } = useLocation();
  if (pathname !== '/') return <Link to={`/${hash}`} onClick={onClick} {...rest}>{children}</Link>;
  const go = (e) => {
    e.preventDefault();
    onClick?.(e);
    scrollToSection(hash);
  };
  return <a href={hash} onClick={go} {...rest}>{children}</a>;
}
