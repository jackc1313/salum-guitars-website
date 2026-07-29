import { ContactInfo } from "./ContactInfo";
import { ContactForm } from "./ContactForm";

export const ContactPage = () => {
  return (
    <div className="max-w-2xl mx-auto px-8 py-16">
      <h1 className="text-3xl font-bold font-mono text-accent mb-8">Contact Me</h1>
      <div className="space-y-12">
        <ContactInfo />
        <div>
          <h2 className="text-xl font-semibold text-light mb-4">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};
