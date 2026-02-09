import { Link, useLocation } from 'react-router-dom';

const TopNav = () => {
  const location = useLocation();
  const showContext = location.pathname !== '/';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-title">
          EksamensLab
        </Link>
        {showContext ? (
          <div className="nav-context">
            <span>Eksamenløp</span>
            <span>•</span>
            <span>Oppdatert i dag</span>
            <span>•</span>
            <span>Uke 42 challenge aktiv</span>
          </div>
        ) : (
          <div className="nav-context">Norsk først · BI-blå visuell identitet</div>
        )}
      </div>
    </header>
  );
};

export default TopNav;
