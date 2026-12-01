import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Global Bizz Hub - Directory Support',
  description: 'Contact Global Bizz Hub for listing verification, removal requests, or advertising inquiries.',
  alternates: { canonical: 'https://www.globalbizzhub.com/contact' },
};

export default function ContactPage() {
  return <ContactForm />;
}
