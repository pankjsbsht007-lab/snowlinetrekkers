import { NavLink } from "react-router-dom";
import { Mountain, Phone, Mail, Share2, Camera, Play, MessageCircle } from "lucide-react";
import { treks } from "../data/treks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-blue-50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-white/10 border border-white/20">
              <Mountain size={20} />
            </span>
            <span className="font-display text-xl text-white">Snowline Trekkers</span>
          </div>
          <p className="text-sm text-blue-100/80 leading-relaxed max-w-xs">
            Guided treks, mountaineering, and camping across the Himalayas —
            personalized adventures that take you beyond the snowline.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href="https://www.facebook.com/snowlinetrekkers.in"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-blue-600 transition-colors"
            >
              <Share2 size={16} />
            </a>
            <a
              href="https://www.instagram.com/snowlinetrekkers.in/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-blue-600 transition-colors"
            >
              <Camera size={16} />
            </a>
            <a
              href="https://www.youtube.com/channel/UCd-6Sb2pnxOLf0XE5-CH68Q"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-blue-600 transition-colors"
            >
              <Play size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wide">Navigate</h4>
          <ul className="space-y-2.5 text-sm text-blue-100/80">
            {[
              ["/", "Home"],
              ["/treks", "Treks"],
              ["/services", "Services"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} className="hover:text-white transition-colors">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wide">Popular Treks</h4>
          <ul className="space-y-2.5 text-sm text-blue-100/80">
            {treks.slice(0, 5).map((t) => (
              <li key={t.slug}>
                <NavLink to={`/treks/${t.slug}`} className="hover:text-white transition-colors">
                  {t.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
  <h4 className="text-white font-semibold mb-4 tracking-wide">Contact</h4>
  <ul className="space-y-3 text-sm text-blue-100/80">
    <li className="flex items-center gap-2">
      <Phone size={16} className="text-blue-300 shrink-0" />
      <a href="tel:+919410365281" className="hover:text-white transition-colors">
        +91 94103 65281
      </a>
    </li>

    {/* New WhatsApp Number */}
    <li className="flex items-center gap-2">
      <MessageCircle size={16} className="text-blue-300 shrink-0" />
      <a
        href="https://wa.me/916396891927"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white transition-colors"
      >
        +91 63968 91927 (WhatsApp)
      </a>
    </li>

    <li className="flex items-center gap-2">
      <Mail size={16} className="text-blue-300 shrink-0" />
      <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=snowlinetrekkers.in@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-white transition-colors break-all"
>
  snowlinetrekkers.in@gmail.com
</a>
    </li>
  </ul>
</div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 text-xs text-blue-100/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {year} Snowline Trekkers. All Rights Reserved.</p>
          <p>Designed &amp; built for Snowline Trekkers.</p>
        </div>
      </div>
    </footer>
  );
}
