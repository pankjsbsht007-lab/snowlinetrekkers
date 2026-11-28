import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="pt-48 pb-32 px-5 text-center">
      <p className="text-blue-600 font-semibold tracking-widest text-sm">404</p>
      <h1 className="font-display text-4xl text-navy-900 mt-3">Trail Not Found</h1>
      <p className="text-navy-700/80 mt-3">This page doesn't exist — let's get you back on route.</p>
      <NavLink
        to="/"
        className="inline-flex items-center gap-2 mt-8 rounded-full bg-blue-600 text-white font-semibold px-7 py-3.5"
      >
        Back to Home
      </NavLink>
    </div>
  );
}
