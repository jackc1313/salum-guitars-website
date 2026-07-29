import { FiPhone, FiMail, FiInstagram } from "react-icons/fi";

const CONTACTS = [
  { icon: FiPhone, label: "+39 123 456 7890", href: "tel:+391234567890" },
  { icon: FiMail, label: "info@salumguitars.com", href: "mailto:info@salumguitars.com" },
  { icon: FiInstagram, label: "@salumguitars", href: "https://instagram.com/salumguitars" },
];

export const ContactInfo = () => {
  return (
    <div className="space-y-4">
      {CONTACTS.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
        >
          <Icon className="text-xl text-accent" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
};
