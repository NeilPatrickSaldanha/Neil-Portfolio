import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToSection, veilNavigate } from './motion';

// Links to a section of the home page: the screen fades out, the page moves there (routing home first when
// needed) and fades back in.
export default function SectionLink({ hash, children, onClick, ...rest }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const go = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // new tab etc.
    e.preventDefault();
    onClick?.(e);
    if (pathname === '/') scrollToSection(hash);
    else veilNavigate(() => navigate(`/${hash}`));
  };
  if (pathname !== '/') return <a href={`/${hash}`} onClick={go} {...rest}>{children}</a>;
  return <a href={hash} onClick={go} {...rest}>{children}</a>;
}
