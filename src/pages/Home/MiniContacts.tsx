import { FiPhone, FiMail, FiInstagram } from "react-icons/fi";

const CONTACTS = [
  { icon: FiPhone, label: "+39 123 456 7890", href: "tel:+391234567890" },
  { icon: FiMail, label: "info@salumguitars.com", href: "mailto:info@salumguitars.com" },
  { icon: FiInstagram, label: "@salumguitars", href: "https://instagram.com/salumguitars" },
];

export const MiniContacts = () => {
  return (
    <section className="py-12 px-8">
      <div className="flex flex-wrap justify-center gap-8">
        {CONTACTS.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted hover:text-accent transition-colors"
          >
            <Icon className="text-lg" />
            <span className="text-sm">{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
};
