// Keep the contact and social links available at the end of the page.

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 border-t border-violet-600/10">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 list-none">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-slate-400 hover:text-violet-400 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#hero"
                className="text-sm text-slate-400 hover:text-violet-400 transition-colors"
              >
                Back to top
              </a>
            </li>
          </ul>
        </nav>
        <div className="text-center">
          <p className="text-slate-500 text-sm font-mono">
            Designed & Built by{" "}
            <span className="gradient-text font-semibold">Mohamed Asif. A</span> ·{" "}
            {currentYear}
          </p>
          <p className="text-slate-600 text-xs mt-1">
            Next.js · Django · PostgreSQL
          </p>
        </div>
      </div>
    </footer>
  );
}
