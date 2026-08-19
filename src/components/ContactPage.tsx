import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, MessageSquare, 
  Sparkles, CheckCircle2, Navigation, Compass 
} from 'lucide-react';
import { Language, ContactInquiry } from '../types';
import { translations } from '../translations';

interface ContactPageProps {
  lang: Language;
  onAddInquiry?: (inquiry: ContactInquiry) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  lang,
  onAddInquiry,
}) => {
  const t = translations[lang];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    if (onAddInquiry) {
      onAddInquiry({
        id: `INQ-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toISOString().split('T')[0],
        fullName: name,
        phone,
        email: 'info@startjoys.uz',
        subject: subject || 'Maslahat olish',
        message,
        isRead: false,
      });
    }

    setIsSent(true);
    setName('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact-page" className="py-12 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-300 text-red-950 text-xs font-black uppercase tracking-wider mb-2.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-red-700" />
            <span>{t.contact.badge}</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 tracking-tight">
            {t.contact.title}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards & Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Card */}
            <div className="bg-white p-6 rounded-3xl border-2 border-amber-200 shadow-md flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-red-950 flex items-center justify-center shrink-0 shadow-sm">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-bold block uppercase tracking-wider">
                  {lang === 'uz' ? "Telefon raqamlari" : "Телефоны"}
                </span>
                <a href="tel:+998712004575" className="font-heading font-black text-lg sm:text-xl text-red-600 hover:text-red-700 block mt-0.5">
                  +998 (71) 200-45-75
                </a>
                <a href="tel:+998901234567" className="text-sm font-bold text-slate-700 hover:text-slate-900 block mt-0.5">
                  +998 (90) 123-45-67 (Telegram/WhatsApp)
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white p-6 rounded-3xl border-2 border-amber-200 shadow-md flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-bold block uppercase tracking-wider">
                  {lang === 'uz' ? "Elektron pochta" : "Электронная почта"}
                </span>
                <a href="mailto:info@startjoys.uz" className="font-heading font-black text-lg text-slate-900 hover:text-red-600 block mt-0.5">
                  info@startjoys.uz
                </a>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === 'uz' ? "Tijoriy taklif va smetalar uchun" : "Для коммерческих предложений и смет"}
                </p>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white p-6 rounded-3xl border-2 border-amber-200 shadow-md flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-bold block uppercase tracking-wider">
                  {lang === 'uz' ? "Bosh ofis va Shourum" : "Главный офис и Шоурум"}
                </span>
                <p className="font-bold text-sm text-slate-900 mt-0.5">
                  {t.contact.address}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2 font-medium">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t.contact.workHours}</span>
                </div>
              </div>
            </div>

            {/* Telegram Direct CTA Button */}
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full p-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.contact.telegramCta}</span>
            </a>

          </div>

          {/* Right Column: Contact Form & Interactive Map (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Quick Contact Form */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-amber-200 shadow-xl space-y-4">
              <h3 className="font-heading font-black text-2xl text-slate-900">
                {t.contact.formTitle}
              </h3>

              {isSent ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <p className="text-xs sm:text-sm font-bold">
                    {t.contact.sentSuccess}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        {t.contact.name} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Masalan: Sardor"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        {t.contact.phoneField} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+998 90 123 45 67"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      {t.contact.subject}
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Masalan: Yangi bog'cha maydonchasi narxi"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      {t.contact.message}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Savolingiz yoki loyiha tafsilotlarini yozing..."
                      className="w-full p-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-heading font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>{t.contact.sendBtn}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Interactive Map Visualizer (Tashkent City & Showroom) */}
            <div className="bg-white rounded-3xl overflow-hidden border-2 border-amber-200 shadow-md">
              <div className="p-4 bg-amber-50 border-b border-amber-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-red-600" />
                  <span className="text-xs font-black text-slate-900">
                    {t.contact.mapTitle}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-slate-500">
                  Toshkent sh., Bunyodkor shoh ko'chasi
                </span>
              </div>

              {/* Map Canvas Frame */}
              <div className="relative aspect-[16/9] w-full bg-slate-200 overflow-hidden">
                <iframe
                  title="Start Joys Tashkent Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47942.36881907767!2d69.2155!3d41.3111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa58445!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
                  className="w-full h-full border-0 grayscale-[0.2]"
                  loading="lazy"
                />
                
                {/* Floating Map Pin Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border-2 border-amber-400 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-red-600 text-white flex items-center justify-center font-black text-xs">
                    SJ
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900">START JOYS BOSH OFIS</p>
                    <p className="text-[10px] text-emerald-600 font-bold">Har kuni 09:00 dan 19:00 gacha ochiq</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
