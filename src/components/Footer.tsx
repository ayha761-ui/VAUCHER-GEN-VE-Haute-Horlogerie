import React, { useState } from 'react';
import { Logo } from './Logo';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import {
  APP_VERSION,
  FORMSPREE_ENDPOINT,
  LAST_UPDATED_DATE,
  submitToFormspree,
} from '../config/siteConfig';
import {
  Headphones,
  Globe,
  Mail,
  Phone,
  GraduationCap,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface FooterProps {
  onNavigate?: (route: 'home' | 'tracking', hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { setIsSupportOpen, setIsLogoModalOpen } = useCart();
  const { t } = useLanguage();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home', hash);
    }
  };

  const handleTrackingLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('tracking');
    }
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    setFormStatus('sending');
    try {
      await submitToFormspree({
        formType: 'Footer Contact Inquiry',
        name: contactName.trim(),
        email: contactEmail.trim(),
        message: contactMessage.trim(),
        version: APP_VERSION,
      });
      setFormStatus('success');
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <footer id="contacte" className="scroll-mt-20 bg-[#070605] border-t border-[#27211b] py-12 text-xs text-[#a3998b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#211c17]">
          <div className="md:col-span-4 space-y-3">
            <Logo size="md" showText={true} />
            <p className="text-xs text-[#9b9182] max-w-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#caa165] block mb-2">
              {t.footer.collectionsHeading}
            </span>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="/#colleccio"
                  onClick={(e) => handleSectionLink(e, '#colleccio')}
                  className="hover:text-[#fbf7ef] transition-colors"
                >
                  {t.footer.links.complications}
                </a>
              </li>
              <li>
                <a
                  href="/#femenina"
                  onClick={(e) => handleSectionLink(e, '#femenina')}
                  className="hover:text-[#e8c599] transition-colors"
                >
                  {t.footer.links.women}
                </a>
              </li>
              <li>
                <a
                  href="/#connectats"
                  onClick={(e) => handleSectionLink(e, '#connectats')}
                  className="hover:text-[#caa165] transition-colors"
                >
                  {t.footer.links.smart}
                </a>
              </li>
              <li>
                <a
                  href="/#manufactura"
                  onClick={(e) => handleSectionLink(e, '#manufactura')}
                  className="hover:text-[#fbf7ef] transition-colors"
                >
                  {t.footer.links.manufacture}
                </a>
              </li>
              <li>
                <a
                  href="/tracking"
                  onClick={handleTrackingLink}
                  className="text-[#caa165] hover:text-[#fbf7ef] transition-colors"
                >
                  {t.footer.links.tracking}
                </a>
              </li>
            </ul>
          </div>

          {/* Student Creator & Contact Details */}
          <div className="md:col-span-3 space-y-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#caa165] block">
              {t.footer.contactHeading}
            </span>
            <div className="flex items-start gap-2 text-[#d6cdc0] leading-snug">
              <GraduationCap className="w-4 h-4 text-[#caa165] shrink-0 mt-0.5" />
              <span>{t.footer.authorCredit}</span>
            </div>
            <div className="space-y-1.5 pt-1">
              <a
                href={`mailto:${t.footer.contactEmail}`}
                className="flex items-center gap-2 text-[#b8ae9f] hover:text-[#caa165] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#caa165] shrink-0" />
                <span className="font-mono text-[11px]">{t.footer.contactEmail}</span>
              </a>
              <a
                href={`tel:${t.footer.contactPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-[#b8ae9f] hover:text-[#caa165] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#caa165] shrink-0" />
                <span className="font-mono text-[11px] tabular-nums">{t.footer.contactPhone}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#caa165] block">
              {t.footer.conciergeHeading}
            </span>
            <p className="text-xs text-[#9b9182]">{t.footer.address}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsSupportOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#161310] hover:bg-[#221d18] border border-[#302922] text-[#e5c384] rounded-lg transition-colors cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5 text-[#caa165]" />
                <span>{t.footer.chatBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsLogoModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#161310] hover:bg-[#221d18] border border-[#302922] text-[#e4dccf] rounded-lg transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#caa165]" />
                <span>{t.footer.sealBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Formspree Direct Contact Form */}
        <div className="py-7 border-b border-[#211c17]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#caa165] block">
                {t.footer.contactForm.heading}
              </span>
              <p className="text-xs text-[#9b9182] leading-relaxed">
                {t.footer.contactForm.subtitle}
              </p>
            </div>

            <form
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleContactSubmit}
              className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <input
                type="text"
                name="name"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder={t.footer.contactForm.namePlaceholder}
                className="sm:col-span-3 px-3.5 py-2.5 bg-[#12100d] border border-[#2c251f] focus:border-[#caa165] rounded-lg text-xs text-[#fbf7ef] placeholder-[#7f7567] outline-none"
              />
              <input
                type="email"
                name="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder={t.footer.contactForm.emailPlaceholder}
                className="sm:col-span-3 px-3.5 py-2.5 bg-[#12100d] border border-[#2c251f] focus:border-[#caa165] rounded-lg text-xs text-[#fbf7ef] placeholder-[#7f7567] outline-none"
              />
              <input
                type="text"
                name="message"
                required
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder={t.footer.contactForm.messagePlaceholder}
                className="sm:col-span-4 px-3.5 py-2.5 bg-[#12100d] border border-[#2c251f] focus:border-[#caa165] rounded-lg text-xs text-[#fbf7ef] placeholder-[#7f7567] outline-none"
              />
              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#caa165] hover:bg-[#d8b177] disabled:opacity-60 text-[#0b0a09] font-semibold text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {formStatus === 'sending'
                    ? t.footer.contactForm.sendingBtn
                    : t.footer.contactForm.submitBtn}
                </span>
              </button>

              {formStatus === 'success' && (
                <div className="sm:col-span-12 flex items-center gap-2 text-xs text-emerald-400 pt-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t.footer.contactForm.successMsg}</span>
                </div>
              )}

              {formStatus === 'error' && (
                <div className="sm:col-span-12 flex items-center gap-2 text-xs text-red-400 pt-1">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{t.footer.contactForm.errorMsg}</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright, Date & Version Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#8e8476]">
          <span>
            © {new Date().getFullYear()} {t.footer.copyright}
          </span>
          <span className="text-[#caa165] tabular-nums">
            {t.footer.updatedLabel}: {LAST_UPDATED_DATE} · {APP_VERSION}
          </span>
          <span>{t.footer.rightTag}</span>
        </div>
      </div>
    </footer>
  );
};
