
import { Link } from 'react-router-dom';
import {
  FaGraduationCap,
  FaFacebook,
  FaTelegram,
  FaGithub,
  FaArrowRight,
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="group inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl text-white shadow-lg transition-transform group-hover:scale-110">
                <FaGraduationCap />
              </span>

              <span>
                <span className="block text-lg font-extrabold text-[var(--heading)]">
                  Online Course
                </span>
                <span className="text-xs font-bold tracking-[0.2em] text-blue-600">
                  ACADEMY
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[var(--muted)]">
              Learn practical technology skills, develop your abilities,
              and build a brighter future through online education.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-5 font-bold text-[var(--heading)]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-[var(--muted)]">
              <Link className="transition hover:translate-x-1 hover:text-blue-600" to="/">
                Home
              </Link>
              <Link className="transition hover:translate-x-1 hover:text-blue-600" to="/courses">
                Explore Courses
              </Link>
              <Link className="transition hover:translate-x-1 hover:text-blue-600" to="/login">
                Login
              </Link>
              <Link className="transition hover:translate-x-1 hover:text-blue-600" to="/register">
                Create Account
              </Link>
            </div>
          </div>

          {/* Learning */}
          <div>
            <h3 className="mb-5 font-bold text-[var(--heading)]">
              Learning
            </h3>

            <div className="flex flex-col gap-3 text-sm text-[var(--muted)]">
              <Link to="/courses" className="transition hover:text-blue-600">
                Web Development
              </Link>
              <Link to="/courses" className="transition hover:text-blue-600">
                Mobile Development
              </Link>
              <Link to="/courses" className="transition hover:text-blue-600">
                Database Development
              </Link>
              <Link to="/courses" className="transition hover:text-blue-600">
                UI/UX Design
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-bold text-[var(--heading)]">
              Stay Connected
            </h3>

            <p className="text-sm leading-6 text-[var(--muted)]">
              Keep learning and stay connected with our academy.
            </p>

            <a
              href="mailto:support@onlineacademy.com"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-violet-600"
            >
              Contact Support <FaArrowRight />
            </a>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <FaFacebook />
              </a>

              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-sky-500 hover:bg-sky-500 hover:text-white"
              >
                <FaTelegram />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Online Course Academy. All rights reserved.
          </p>

          <p className="font-semibold text-blue-600">
            Learn. Practice. Grow.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
