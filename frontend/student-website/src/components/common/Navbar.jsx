
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  FaGraduationCap,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
  FaArrowRight,
} from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
  ];

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-blue-600/10 text-blue-600'
        : isDark
          ? 'text-slate-300 hover:bg-slate-700 hover:text-white'
          : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        isDark
          ? 'border-slate-700 bg-slate-950/95'
          : 'border-slate-200 bg-white/95'
      }`}
    >
      <nav className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
          aria-label="Online Course Academy home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl text-white shadow-lg shadow-blue-600/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            <FaGraduationCap />
          </span>

          <span className="flex flex-col">
            <span
              className={`text-lg font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Online Course
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
              ACADEMY
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={linkClass}
            >
              {item.name}
            </NavLink>
          ))}

          <a
            href="/#about"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isDark
                ? 'text-slate-300 hover:bg-slate-700 hover:text-white'
                : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
            }`}
          >
            About
          </a>
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:rotate-12 hover:scale-110 ${
              isDark
                ? 'border-slate-700 bg-slate-800 text-yellow-300 hover:bg-slate-700'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
            }`}
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </button>

          <Link
            to="/login"
            className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
              isDark
                ? 'text-slate-200 hover:bg-slate-800'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Login
          </Link>

          <Link
            to="/register"
            className="group flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/30"
          >
            Get Started
            <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`flex h-10 w-10 items-center justify-center rounded-full border ${
              isDark
                ? 'border-slate-700 bg-slate-800 text-yellow-300'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-colors ${
              isDark
                ? 'text-white hover:bg-slate-800'
                : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className={`border-t px-4 pb-5 pt-3 shadow-xl md:hidden ${
            isDark
              ? 'border-slate-700 bg-slate-950'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={closeMenu}
                className={linkClass}
              >
                {item.name}
              </NavLink>
            ))}

            <a
              href="/#about"
              onClick={closeMenu}
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                isDark
                  ? 'text-slate-300 hover:bg-slate-800'
                  : 'text-slate-600 hover:bg-blue-50'
              }`}
            >
              About
            </a>

            <div
              className={`my-2 border-t ${
                isDark ? 'border-slate-700' : 'border-slate-200'
              }`}
            />

            <Link
              to="/login"
              onClick={closeMenu}
              className={`rounded-lg px-3 py-2.5 text-center text-sm font-bold ${
                isDark
                  ? 'text-slate-200 hover:bg-slate-800'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-center text-sm font-bold text-white shadow-md transition-all hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
