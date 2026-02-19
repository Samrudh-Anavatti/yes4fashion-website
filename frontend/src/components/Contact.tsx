import { Phone, Mail, Facebook } from 'lucide-react';
import { contactItems } from '@/data/content';
import type { ContactItem } from '@/data/content';

const iconMap = {
  phone: Phone,
  email: Mail,
  facebook: Facebook,
} as const;

function ContactCard({ item }: { item: ContactItem }) {
  const Icon = iconMap[item.type];

  return (
    <a
      href={item.href}
      target={item.type === 'facebook' ? '_blank' : undefined}
      rel={item.type === 'facebook' ? 'noopener noreferrer' : undefined}
      className="flex flex-col items-center p-8 rounded-sm bg-white/10 backdrop-blur-sm hover:bg-white/20 transition border border-white/20"
    >
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center mb-6 shadow-lg">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="mb-3 text-sm tracking-wider uppercase text-white">{item.label}</h3>
      <p className="text-sm text-white/90">{item.value}</p>
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-48 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-rose-800 to-amber-900 opacity-95" />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl tracking-wide mb-16 uppercase text-white">Get In Touch</h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {contactItems.map((item) => (
            <ContactCard key={item.type} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
