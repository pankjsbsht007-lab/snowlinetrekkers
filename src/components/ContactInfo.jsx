import { MapPin, Mail, Phone } from "lucide-react";

const cards = [
  {
    icon: MapPin,
    title: "Base Location",
    lines: ["Uttarakhand, India"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["snowlinetrekkers.in@gmail.com"],
     href:"https://mail.google.com/mail/?view=cm&fs=1&to=snowlinetrekkers.in@gmail.com"
  },
  {
    icon: Phone,
    title: "Call / WhatsApp",
    lines: [
      { text: "+91 94103 65281", href: "tel:+919410365281" },
      { text: "+91 63968 91927", href: "https://wa.me/916396891927" },
    ],
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-3xl text-navy-900">Start Your Journey</h2>
        <p className="text-navy-700/80 mt-3 max-w-sm">
          Our team is ready to craft the right Himalayan trek for you. Reach out and let's begin.
        </p>
      </div>

      {cards.map(({ icon: Icon, title, lines, href }) => (
        <div
          key={title}
          className="rounded-2xl border border-blue-100 bg-white p-6 flex items-start gap-4"
        >
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-blue-50 text-blue-600 shrink-0">
            <Icon size={20} />
          </span>
          <div>
            <p className="font-semibold text-navy-900">{title}</p>
            {lines.map((line, idx) => {
              const isObject = typeof line === "object";
              const label = isObject ? line.text : line;
              const link = isObject ? line.href : href;

              return link ? (
                <a
                  key={idx}
                  href={link}
                  className="block text-sm text-navy-700/80 hover:text-blue-600 transition-colors break-all"
                >
                  {label}
                </a>
              ) : (
                <p key={idx} className="text-sm text-navy-700/80">
                  {label}
                </p>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}