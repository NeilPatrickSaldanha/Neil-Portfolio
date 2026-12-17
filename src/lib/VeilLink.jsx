import { Link, useNavigate } from 'react-router-dom';
import { veilNavigate } from './motion';

// A link to another page that dissolves through the background colour instead of cutting straight over
// (the same fade the project pages use). New-tab clicks (cmd/ctrl/shift/middle) behave like a normal link.
export default function VeilLink({ to, onClick, ...rest }) {
  const navigate = useNavigate();
  const go = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    veilNavigate(() => navigate(to));
  };
  return <Link to={to} onClick={go} {...rest} />;
}
