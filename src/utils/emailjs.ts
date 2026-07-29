import emailjs from "@emailjs/browser";

// Replace these with your actual EmailJS credentials
// Sign up at https://www.emailjs.com/ (free tier: 200 emails/month)
const SERVICE_ID = "YOUR_SERVICE_ID";
const CONTACT_TEMPLATE_ID = "YOUR_CONTACT_TEMPLATE_ID";
const WIZARD_TEMPLATE_ID = "YOUR_WIZARD_TEMPLATE_ID";
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type WizardFormData = {
  configuration: string;
};

export const sendContactEmail = async (data: ContactFormData): Promise<void> => {
  await emailjs.send(SERVICE_ID, CONTACT_TEMPLATE_ID, {
    from_name: data.name,
    from_email: data.email,
    subject: data.subject,
    message: data.message,
  }, PUBLIC_KEY);
};

export const sendWizardEmail = async (data: WizardFormData): Promise<void> => {
  await emailjs.send(SERVICE_ID, WIZARD_TEMPLATE_ID, {
    configuration: data.configuration,
  }, PUBLIC_KEY);
};
