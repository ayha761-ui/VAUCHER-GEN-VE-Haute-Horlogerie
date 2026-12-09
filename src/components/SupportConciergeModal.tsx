import React, { useState, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { WATCHES_CATALOG } from '../data/watches';
import { ChatMessage, Watch } from '../types';
import { CrestSVG } from './Logo';
import { WatchImage } from './WatchImage';
import { FORMSPREE_ENDPOINT, submitToFormspree } from '../config/siteConfig';
import {
  X,
  Send,
  ShieldCheck,
  Compass,
  Truck,
  Landmark,
  Calendar,
  KeyRound,
  Wrench,
  Clock,
  RotateCcw,
  ChevronDown,
  MapPin,
  Sparkles,
} from 'lucide-react';

type DepartmentId = 'master' | 'logistics' | 'banking';

const DEPT_ICONS: Record<DepartmentId, React.FC<{ className?: string }>> = {
  master: Compass,
  logistics: Truck,
  banking: Landmark,
};

export const SupportConciergeModal: React.FC = () => {
  const { isSupportOpen, setIsSupportOpen, supportContext, setSupportContext } = useCart();
  const { formatPrice } = useCurrency();
  const { t, language, locale, localizeWatch } = useLanguage();

  const [activeDeptId, setActiveDeptId] = useState<DepartmentId>('master');
  const [genevaClock, setGenevaClock] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingSalon, setBookingSalon] = useState(t.support.salonOptions[0].value);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingSlot, setBookingSlot] = useState(t.support.slotOptions[0].value);
  const [bookingEmail, setBookingEmail] = useState('');

  const departments = (['master', 'logistics', 'banking'] as DepartmentId[]).map((id) => ({
    id,
    icon: DEPT_ICONS[id],
    ...t.support.departments[id],
  }));

  const activeDept = departments.find((d) => d.id === activeDeptId) || departments[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: activeDept.welcomeNote,
      specialist: activeDept.specialistName,
      location: activeDept.deskLocation,
      timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Sync booking options & initial pristine welcome message when language switches
  useEffect(() => {
    setBookingSalon(t.support.salonOptions[0].value);
    setBookingSlot(t.support.slotOptions[0].value);
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome-msg') {
        const deptInfo = t.support.departments[activeDeptId];
        return [
          {
            id: 'welcome-msg',
            sender: 'bot',
            text: deptInfo.welcomeNote,
            specialist: deptInfo.specialistName,
            location: deptInfo.deskLocation,
            timestamp: new Date().toLocaleTimeString(locale, {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ];
      }
      return prev;
    });
  }, [language, activeDeptId, locale, t]);

  const rawAttachedWatch: Watch | undefined = WATCHES_CATALOG.find(
    (w) =>
      (supportContext.reference && w.reference === supportContext.reference) ||
      (supportContext.watchName && w.name === supportContext.watchName)
  );
  const attachedWatch = rawAttachedWatch ? localizeWatch(rawAttachedWatch) : undefined;

  useEffect(() => {
    if (!isSupportOpen) return;

    const refreshClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat(locale, {
          timeZone: 'Europe/Zurich',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setGenevaClock(formatted);
      } catch {
        setGenevaClock(
          new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
        );
      }
    };

    refreshClock();
    const interval = window.setInterval(refreshClock, 15000);
    return () => clearInterval(interval);
  }, [isSupportOpen, locale]);

  useEffect(() => {
    if (isSupportOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isSupportOpen]);

  if (!isSupportOpen) return null;

  const handleSelectWatch = (watchId: string) => {
    if (!watchId) {
      setSupportContext({});
      return;
    }
    const found = WATCHES_CATALOG.find((w) => w.id === watchId);
    if (found) {
      setSupportContext({
        watchName: found.name,
        reference: found.reference,
        price: formatPrice(found.priceUSD),
      });
    }
  };

  const handleSwitchDept = (dept: (typeof departments)[number]) => {
    setActiveDeptId(dept.id);
    setMessages((prev) => [
      ...prev,
      {
        id: `dept-${dept.id}-${Date.now()}`,
        sender: 'bot',
        text: dept.welcomeNote,
        specialist: dept.specialistName,
        location: dept.deskLocation,
        timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-msg',
        sender: 'bot',
        text: activeDept.welcomeNote,
        specialist: activeDept.specialistName,
        location: activeDept.deskLocation,
        timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setShowBookingForm(false);
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputText('');
    setIsSending(true);

    try {
      const res = await fetch('/api/support/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          conversationHistory: nextHistory,
          language,
          context: {
            ...supportContext,
            department: activeDept.title,
          },
        }),
      });
      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply || t.support.fallbackReply,
        specialist: data.specialist || activeDept.specialistName,
        location: data.location || activeDept.deskLocation,
        timestamp:
          data.timestamp ||
          new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'bot',
          text: t.support.reconnectError,
          specialist: activeDept.specialistName,
          location: activeDept.deskLocation,
          timestamp: new Date().toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const chosenDate = bookingDate || t.support.nextAvailability;
    const watchPart = attachedWatch
      ? t.support.watchPartTemplate
          .replace('{watchName}', attachedWatch.name)
          .replace('{reference}', attachedWatch.reference)
      : '';
    const prompt = t.support.bookingPromptTemplate
      .replace('{salon}', bookingSalon)
      .replace('{date}', chosenDate)
      .replace('{slot}', bookingSlot)
      .replace('{watchPart}', watchPart);

    try {
      await submitToFormspree({
        formType: 'Private Salon Appointment Request',
        salon: bookingSalon,
        preferredDate: chosenDate,
        timeSlot: bookingSlot,
        email: bookingEmail.trim() || undefined,
        attachedWatch: attachedWatch ? `${attachedWatch.name} (${attachedWatch.reference})` : 'None',
        language,
      });
    } catch {
      // Keep concierge booking flow uninterrupted
    }

    setBookingEmail('');
    setShowBookingForm(false);
    sendMessage(prompt);
  };

  const handleVerifyNfcClick = () => {
    if (attachedWatch) {
      sendMessage(
        t.support.verifyNfcPromptWithWatch
          .replace('{watchName}', attachedWatch.name)
          .replace('{reference}', attachedWatch.reference)
      );
    } else {
      sendMessage(t.support.verifyNfcPromptGeneric);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-2 sm:p-5"
      onClick={() => setIsSupportOpen(false)}
    >
      <div
        className="w-full max-w-5xl h-[92vh] sm:h-[680px] bg-[#12100e] border border-[#302922] rounded-2xl shadow-[0_28px_80px_rgba(0,0,0,0.95)] flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* LEFT ATELIER DESK PANEL */}
        <aside className="w-full md:w-80 lg:w-[340px] shrink-0 bg-[#161310] border-b md:border-b-0 md:border-r border-[#2a241e] flex flex-col justify-between overflow-y-auto">
          <div className="p-4 sm:p-5 space-y-4">
            {/* Brand Salon Header */}
            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#27211b]">
              <div className="flex items-center gap-2.5">
                <CrestSVG className="w-9 h-9 shrink-0" />
                <div>
                  <h3 className="font-serif text-sm sm:text-base text-[#fbf7ef] font-semibold tracking-wide">
                    {t.support.salonTitle}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#caa165] tabular-nums">
                    <Clock className="w-3 h-3" />
                    <span>
                      {t.support.genevaLabel} {genevaClock || '--:--'} CET
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile Close Button */}
              <button
                type="button"
                onClick={() => setIsSupportOpen(false)}
                className="md:hidden p-1.5 rounded-full bg-[#1e1a16] hover:bg-[#2a241e] text-[#a3998b] hover:text-[#fbf7ef] border border-[#342c24] cursor-pointer"
                aria-label={t.support.closeLabel}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Specialist Department Switcher */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#918677] block mb-2">
                {t.support.deptHeading}
              </span>
              <div className="grid grid-cols-3 md:grid-cols-1 gap-1.5">
                {departments.map((dept) => {
                  const IconComp = dept.icon;
                  const isActive = dept.id === activeDeptId;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => handleSwitchDept(dept)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all flex items-center gap-2.5 cursor-pointer ${
                        isActive
                          ? 'bg-[#221d18] border-[#caa165]/70 text-[#fbf7ef] shadow-md'
                          : 'bg-[#12100d] border-[#27211b] text-[#b2a898] hover:border-[#3c332a] hover:text-[#fbf7ef]'
                      }`}
                    >
                      <div
                        className={`p-1.5 rounded-lg shrink-0 ${
                          isActive ? 'bg-[#caa165] text-[#0b0a09]' : 'bg-[#1d1915] text-[#caa165]'
                        }`}
                      >
                        <IconComp className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate md:hidden">
                          {dept.shortLabel}
                        </div>
                        <div className="text-xs font-medium truncate hidden md:block">
                          {dept.title}
                        </div>
                        <div className="text-[10px] text-[#918677] truncate hidden md:block">
                          {dept.specialistName}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Watch Attachment Selector */}
            <div className="p-3 rounded-xl bg-[#110f0d] border border-[#27211b] space-y-2.5">
              <label
                htmlFor="concierge-watch-select"
                className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#caa165] flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3" />
                <span>{t.support.attachedPieceHeading}</span>
              </label>

              <div className="relative">
                <select
                  id="concierge-watch-select"
                  value={attachedWatch?.id || ''}
                  onChange={(e) => handleSelectWatch(e.target.value)}
                  className="w-full appearance-none bg-[#1c1814] border border-[#342c24] focus:border-[#caa165] rounded-lg px-3 py-2 pr-8 text-xs text-[#fbf7ef] outline-none cursor-pointer"
                >
                  <option value="">{t.support.noPieceSelected}</option>
                  {WATCHES_CATALOG.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#a3998b] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {attachedWatch && (
                <div className="flex items-center gap-2.5 pt-1">
                  <div className="w-11 h-11 rounded-lg overflow-hidden border border-[#322b23] shrink-0 bg-[#090807]">
                    <WatchImage
                      src={attachedWatch.image}
                      alt={attachedWatch.name}
                      reference={attachedWatch.reference}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-[#fbf7ef] truncate">
                      {attachedWatch.name}
                    </div>
                    <div className="text-[10px] font-mono text-[#9b9182] truncate">
                      {attachedWatch.reference}
                    </div>
                    <div className="text-[11px] font-mono text-[#caa165] font-semibold tabular-nums">
                      {formatPrice(attachedWatch.priceUSD)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Atelier Services */}
            <div className="hidden md:block space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#918677] block mb-1.5">
                {t.support.atelierServicesHeading}
              </span>

              <button
                type="button"
                onClick={() => setShowBookingForm((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                  showBookingForm
                    ? 'bg-[#caa165]/15 border-[#caa165] text-[#f3d89c]'
                    : 'bg-[#12100d] border-[#27211b] text-[#dfd6c8] hover:border-[#caa165]/50 hover:text-[#fbf7ef]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#caa165]" />
                  <span>{t.support.requestAppointmentBtn}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleVerifyNfcClick}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-[#12100d] border border-[#27211b] text-xs text-[#dfd6c8] hover:border-[#caa165]/50 hover:text-[#fbf7ef] transition-colors cursor-pointer text-left"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#caa165] shrink-0" />
                <span>{t.support.verifyNfcBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => sendMessage(t.support.maintenancePrompt)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-[#12100d] border border-[#27211b] text-xs text-[#dfd6c8] hover:border-[#caa165]/50 hover:text-[#fbf7ef] transition-colors cursor-pointer text-left"
              >
                <Wrench className="w-3.5 h-3.5 text-[#caa165] shrink-0" />
                <span>{t.support.maintenanceGuideBtn}</span>
              </button>
            </div>
          </div>

          {/* Inline Private Appointment Form or Location Signature */}
          <div className="p-4 border-t border-[#27211b] bg-[#110f0d] hidden md:block">
            {showBookingForm ? (
              <form action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleBookingSubmit} className="space-y-2.5 text-xs">
                <div className="font-serif text-[#caa165] font-medium flex items-center justify-between">
                  <span>{t.support.bookingHeader}</span>
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="text-[10px] text-[#918677] hover:text-[#fbf7ef] cursor-pointer"
                  >
                    {t.support.cancelBtn}
                  </button>
                </div>

                <select
                  name="salon"
                  value={bookingSalon}
                  onChange={(e) => setBookingSalon(e.target.value)}
                  className="w-full bg-[#1c1814] border border-[#342c24] rounded-lg px-2.5 py-1.5 text-[11px] text-[#fbf7ef] outline-none"
                >
                  {t.support.salonOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <input
                  type="email"
                  name="email"
                  value={bookingEmail}
                  onChange={(e) => setBookingEmail(e.target.value)}
                  placeholder={t.footer.contactForm.emailPlaceholder}
                  className="w-full bg-[#1c1814] border border-[#342c24] rounded-lg px-2.5 py-1.5 text-[11px] text-[#fbf7ef] placeholder-[#756b5e] outline-none"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    name="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="bg-[#1c1814] border border-[#342c24] rounded-lg px-2 py-1.5 text-[11px] text-[#fbf7ef] outline-none"
                  />
                  <select
                    name="slot"
                    value={bookingSlot}
                    onChange={(e) => setBookingSlot(e.target.value)}
                    className="bg-[#1c1814] border border-[#342c24] rounded-lg px-2 py-1.5 text-[11px] text-[#fbf7ef] outline-none"
                  >
                    {t.support.slotOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-[#caa165] hover:bg-[#dcb474] text-[#0b0a09] font-semibold rounded-lg text-[11px] transition-colors cursor-pointer"
                >
                  {t.support.confirmBookingBtn}
                </button>
              </form>
            ) : (
              <div className="flex items-start gap-2 text-[11px] text-[#9b9182]">
                <MapPin className="w-3.5 h-3.5 text-[#caa165] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#dfd6c8] font-medium">Rue du Rhône 42 · Genève</div>
                  <div className="text-[10px]">{t.support.languagesNote}</div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT CONVERSATION WORKSPACE */}
        <div className="flex-1 flex flex-col min-h-0 bg-[#0e0c0a]">
          {/* Active Specialist Chat Header */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#161310] border-b border-[#2a241e] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-serif text-sm sm:text-base text-[#fbf7ef] font-medium truncate">
                  {activeDept.specialistName}
                </h4>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#211c17] border border-[#362e26] text-[10px] font-mono text-[#caa165]">
                  {activeDept.shortLabel}
                </span>
              </div>
              <p className="text-[11px] text-[#a3998b] truncate">
                {activeDept.roleTitle} · {activeDept.deskLocation}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                className="p-2 rounded-lg bg-[#1c1814] hover:bg-[#27211b] text-[#a3998b] hover:text-[#fbf7ef] border border-[#322b23] transition-colors cursor-pointer"
                title={t.support.resetChatTitle}
                aria-label={t.support.resetChatTitle}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsSupportOpen(false)}
                className="hidden md:flex p-2 rounded-lg bg-[#1c1814] hover:bg-[#27211b] text-[#a3998b] hover:text-[#fbf7ef] border border-[#322b23] transition-colors cursor-pointer"
                aria-label={t.support.closeLabel}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Attached Watch Context Strip */}
          {attachedWatch && (
            <div className="px-4 sm:px-6 py-2 bg-[#181511] border-b border-[#2a241e] flex items-center justify-between gap-3 text-xs">
              <span className="text-[#dfd6c8] truncate">
                {t.support.consultingPiece}{' '}
                <strong className="text-[#caa165] font-medium">{attachedWatch.name}</strong>{' '}
                <span className="text-[10px] font-mono text-[#918677] hidden sm:inline">
                  ({attachedWatch.reference})
                </span>
              </span>
              <span className="font-mono text-[#fbf7ef] font-semibold tabular-nums shrink-0">
                {formatPrice(attachedWatch.priceUSD)}
              </span>
            </div>
          )}

          {/* Conversation Feed */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span
                    className={`text-[10px] font-mono ${
                      msg.sender === 'user' ? 'text-[#918677]' : 'text-[#caa165]'
                    }`}
                  >
                    {msg.sender === 'user'
                      ? t.support.youLabel
                      : msg.specialist || activeDept.specialistName}
                  </span>
                  <span className="text-[10px] font-mono text-[#756b5e] tabular-nums">
                    {msg.timestamp}
                  </span>
                </div>

                <div
                  className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#caa165] text-[#0b0a09] font-medium rounded-br-sm'
                      : 'bg-[#191612] border border-[#2f2821] text-[#eee6d9] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="text-xs font-mono text-[#caa165] px-1">
                {activeDept.specialistName} {t.support.draftingSuffix}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Department-Specific Quick Inquiries */}
          <div className="px-4 sm:px-6 py-2.5 border-t border-[#241f19] bg-[#13110e] flex items-center gap-2 overflow-x-auto">
            {activeDept.prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="shrink-0 px-3 py-1.5 bg-[#1c1814] hover:bg-[#27211b] border border-[#322b23] hover:border-[#caa165]/50 rounded-lg text-[11px] text-[#dfd6c8] hover:text-[#f3d89c] transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Message Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputText);
            }}
            className="p-3.5 sm:px-6 sm:py-4 bg-[#161310] border-t border-[#2a241e] flex items-center gap-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`${t.support.inputPlaceholderPrefix} ${activeDept.shortLabel}...`}
              className="flex-1 px-4 py-2.5 bg-[#0e0c0a] border border-[#322b23] focus:border-[#caa165] rounded-xl text-xs sm:text-sm text-[#fbf7ef] placeholder-[#756b5e] outline-none"
            />
            <button
              type="submit"
              disabled={isSending || !inputText.trim()}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-[#caa165] hover:bg-[#dcb474] disabled:opacity-40 text-[#0b0a09] font-semibold text-xs rounded-xl transition-colors cursor-pointer shrink-0"
              aria-label={t.support.sendBtn}
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t.support.sendBtn}</span>
            </button>
          </form>

          {/* Confidentiality Footer */}
          <div className="px-4 sm:px-6 py-1.5 bg-[#090807] border-t border-[#211c17] text-[10px] font-mono text-[#8e8476] flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-[#caa165]" />
              <span>{t.support.encryptedFooter}</span>
            </span>
            <span className="hidden sm:inline">{t.support.continuousService}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
