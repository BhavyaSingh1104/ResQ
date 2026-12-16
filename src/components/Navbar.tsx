import { ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* Logo */}

        <Link to="/" className="flex items-center gap-3">
          <ShieldAlert className="text-blue-600" size={32} />

          <h1 className="text-2xl font-bold text-slate-900">
            CrisisAI
          </h1>
        </Link>

        {/* Navigation */}

        <div className="hidden gap-10 text-slate-600 md:flex">

          <a href="#features" className="transition hover:text-blue-600">
            Features
          </a>

          <a href="#dashboard" className="transition hover:text-blue-600">
            Dashboard
          </a>

          <a href="#contact" className="transition hover:text-blue-600">
            Contact
          </a>

        </div>

        {/* Right Side Buttons */}

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="rounded-xl border border-slate-300 px-5 py-3 font-semibold transition hover:bg-slate-100"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Sign Up
          </Link>

          <a
            href="#report"
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Report Incident
          </a>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;