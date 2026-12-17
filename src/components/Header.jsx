
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import {
  Phone,
  Mail,
  CalendarDays,
  ChevronDown,
  Menu,
  X,
  Home,
  MapPin,
  Scissors,
  Images,
  CircleHelp,
} from 'lucide-react';

import logo from '../assets/logo.png';
import '../styles/header.css';

const locations = [
  { name: 'Aubrey', path: '/locations/aubrey' },
  { name: 'Little Elm', path: '/locations/little-elm' },
  { name: 'Seagoville', path: '/locations/seagoville' },
];

const navigation = [
  {
    name: 'Home',
    path: '/',
    icon: Home,
    end: true,
  },
  {
    name: 'Station Rentals & Careers',
    path: '/rentals',
    icon: Scissors,
  },
  {
    name: 'Amenities & Gallery',
    path: '/amenities',
    icon: Images,
  },
  {
    name: 'FAQ',
    path: '/faq',
    icon: CircleHelp,
  },
];

function Header() {
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownRef = useRef(null);
  const mobileNavRef = useRef(null);

  const closeMenus = () => {
    setLocationsOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setLocationsOpen(false);
      }

      if (
        mobileNavRef.current &&
        !mobileNavRef.current.contains(event.target) &&
        !event.target.closest('.mobile-menu-toggle')
      ) {
        setMobileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeMenus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileOpen((previous) => !previous);
    setLocationsOpen(false);
  };

  const toggleLocations = () => {
    setLocationsOpen((previous) => !previous);
  };

  return (
    <header className="site-header">
      <div className="header-container">

        {/* LOGO */}
        <Link
          to="/"
          className="brand-logo"
          onClick={closeMenus}
          aria-label="The Cut Studio Home"
        >
          <img src={logo} alt="The Cut Studio" />
        </Link>

        <div className="header-right">

          {/* CONTACT INFORMATION */}
          <div className="header-top">
            <a
              href="tel:+14695368695"
              className="top-contact"
              aria-label="Call The Cut Studio"
            >
              <Phone size={15} />
              <span>(469) 536-8695</span>
            </a>

            <span className="contact-divider"></span>

            <a
              href="mailto:info@TheCutStudio.net"
              className="top-contact"
              aria-label="Email The Cut Studio"
            >
              <Mail size={16} />
              <span>info@TheCutStudio.net</span>
            </a>
          </div>

          {/* NAVIGATION */}
          <div className="header-main">

            {/* MOBILE MENU BUTTON */}
            <button
              className="mobile-menu-toggle"
              type="button"
              onClick={toggleMobileMenu}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

            <nav
              ref={mobileNavRef}
              className={`main-nav ${mobileOpen ? 'active' : ''}`}
            >

              {/* HOME - FIRST */}
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={closeMenus}
              >
                <Home size={16} strokeWidth={2.2} />
                <span>Home</span>
              </NavLink>

              {/* LOCATIONS - SECOND */}
              <div
                className={`nav-dropdown ${locationsOpen ? 'open' : ''}`}
                ref={dropdownRef}
              >
                <div className="locations-nav-control">

                  <NavLink
                    to="/locations"
                    end
                    className={({ isActive }) =>
                      `nav-link locations-main-link ${
                        isActive ? 'active' : ''
                      }`
                    }
                    onClick={closeMenus}
                  >
                    <MapPin size={16} strokeWidth={2.2} />
                    <span>Locations</span>
                  </NavLink>

                  <button
                    type="button"
                    className="dropdown-arrow"
                    aria-label="Toggle locations menu"
                    aria-expanded={locationsOpen}
                    onClick={toggleLocations}
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>

                {/* LOCATION BRANCHES */}
                {locationsOpen && (
                  <div className="dropdown-menu">
                    {locations.map((location) => (
                      <NavLink
                        key={location.path}
                        to={location.path}
                        className={({ isActive }) =>
                          `dropdown-item ${
                            isActive ? 'active' : ''
                          }`
                        }
                        onClick={closeMenus}
                      >
                        <MapPin size={15} />
                        <span>{location.name}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>

              {/* STATION RENTALS */}
              <NavLink
                to="/rentals"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={closeMenus}
              >
                <Scissors size={16} strokeWidth={2.2} />
                <span>Station Rentals & Careers</span>
              </NavLink>

              {/* AMENITIES */}
              <NavLink
                to="/amenities"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={closeMenus}
              >
                <Images size={16} strokeWidth={2.2} />
                <span>Amenities & Gallery</span>
              </NavLink>

              {/* FAQ */}
              <NavLink
                to="/faq"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={closeMenus}
              >
                <CircleHelp size={16} strokeWidth={2.2} />
                <span>FAQ</span>
              </NavLink>

              {/* BOOK A TOUR */}
              <Link
                to="/contact"
                className="nav-cta"
                onClick={closeMenus}
              >
                <CalendarDays size={17} />
                <span>Book a Tour / Apply</span>
              </Link>

            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
