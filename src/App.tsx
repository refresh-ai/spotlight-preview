import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ChevronDown, 
  ChevronUp, 
  Instagram, 
  Star, 
  Menu,
  X,
  ArrowRight,
  ExternalLink,
  Calendar,
  ArrowLeft
} from 'lucide-react';
import { FlickeringGrid } from '@/src/components/ui/flickering-grid';
import { LetterSwapForward } from '@/src/components/ui/letter-swap';
import Lenis from 'lenis';

// --- Constants ---
const PLANITY_URL = "https://www.planity.com/de-DE/spotlight-hair-design-burgdorf-31303";
const GOOGLE_REVIEWS_URL = "https://www.google.com/search?sca_esv=af8dce034db735b1&cs=1&sxsrf=ANbL-n5LqebwMDN8pS9iP6xzgFE2RhC2-g:1774192132915&q=Spotlight+Hair+Design+Burgdorf+Rezensionen&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxIxNLUwtTQwNLe0MDU1MwAyzEzMNzAyvmLUCi7IL8nJTM8oUfBIzCxScEktzkzPU3AqLUpPyS9KUwhKrUrNK87Mz0vNW8RKgmIAp6tAEXUAAAA&rldimm=15859017985560017647&tbm=lcl&hl=de-DE&sa=X&ved=2ahUKEwj92uDe5LOTAxUaRPEDHQs1HgoQ9fQKegQIEBAG&biw=3200&bih=1647&dpr=1.2#lkt=LocalPoiReviews";

// --- Types ---
interface ServiceItem {
  name: string;
  price: string;
}

interface ServiceCategory {
  id: string;
  title: string;
  items: ServiceItem[];
}

interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

// --- Data ---
const SERVICES: ServiceCategory[] = [
  {
    id: 'damen-kurz',
    title: 'DAMEN kurz',
    items: [
      { name: 'Waschen, schneiden, föhnen', price: 'ab 38 €' },
      { name: 'Waschen, schneiden, selber föhnen', price: 'ab 31 €' },
      { name: 'Waschen, föhnen', price: 'ab 25 €' },
      { name: 'Pflegedauerwelle', price: 'ab 75 €' },
      { name: 'Ansatzfarbe bis 2 cm', price: 'ab 43 €' },
      { name: 'Color / Intensivtönung', price: 'ab 55 €' },
      { name: 'Farbabzug', price: 'ab 45 €' },
      { name: 'Foliensträhnen', price: 'ab 65 €' },
      { name: 'Haubensträhnen', price: 'ab 55 €' },
      { name: 'Glossing', price: 'ab 37 €' },
      { name: 'Foliensträhnen + Gloss + schneiden und stylen', price: 'ab 142 €' },
      { name: 'Balayage + Gloss + schneiden und stylen', price: 'ab 225 €' },
      { name: 'Ansatzfarbe Inoa', price: 'ab 48 €' },
      { name: 'Kinderhaarschnitt Mädchen bis 12 Jahre', price: 'ab 20 €' },
      { name: 'Komplettfarbe Inoa', price: 'ab 65 €' },
    ]
  },
  {
    id: 'damen-lang',
    title: 'DAMEN LANG',
    items: [
      { name: 'Waschen, schneiden, föhnen', price: 'ab 55 €' },
      { name: 'Waschen, schneiden, selber föhnen', price: 'ab 33 €' },
      { name: 'Waschen, föhnen', price: 'ab 35 €' },
      { name: 'Pflegedauerwelle', price: 'ab 85 €' },
      { name: 'Ansatzfarbe bis 2 cm', price: 'ab 43 €' },
      { name: 'Color / Intensivtönung', price: 'ab 70 €' },
      { name: 'Farbabzug', price: 'ab 45 €' },
      { name: 'Foliensträhnen', price: 'ab 95 €' },
      { name: 'Glossing', price: 'ab 49 €' },
      { name: 'Balayage / Ombre / Babylights', price: 'ab 125 €' },
      { name: 'Sun Lights', price: 'ab 85 €' },
      { name: 'Hochsteckfrisur', price: 'ab 55 €' },
      { name: 'Brautfrisur', price: 'ab 95 €' },
      { name: 'Strähnen + Gloss + schneiden und stylen', price: 'ab 195 €' },
      { name: 'Balayage + Gloss + schneiden und stylen', price: 'ab 225 €' },
      { name: 'Ansatzfarbe Inoa', price: 'ab 48 €' },
      { name: 'Kinderhaarschnitt Mädchen bis 12 Jahre', price: 'ab 25 €' },
      { name: 'Komplettfarbe Inoa', price: 'ab 85 €' },
    ]
  },
  {
    id: 'herren',
    title: 'HERREN',
    items: [
      { name: 'Waschen, schneiden, stylen', price: 'ab 26 €' },
      { name: 'Maschinenschnitt', price: 'ab 12 €' },
      { name: 'Rasieren', price: 'ab 12 €' },
      { name: 'Schneiden, stylen', price: 'ab 23 €' },
      { name: 'Kinderhaarschnitt 7 bis 12', price: 'ab 15 €' },
    ]
  },
  {
    id: 'keratin',
    title: 'KERATINBEHANDLUNG',
    items: [
      { name: 'Keratinbotox', price: 'ab 100 €' },
      { name: 'Keratinglättung', price: 'ab 150 €' },
      { name: 'Haarverlängerung', price: 'ab 250 €' },
    ]
  },
  {
    id: 'kosmetik',
    title: 'KOSMETIK',
    items: [
      { name: 'Tages Make-up', price: 'ab 25 €' },
      { name: 'Abend Make-up', price: 'ab 35 €' },
      { name: 'Braut Make-up', price: 'ab 45 €' },
      { name: 'Augenbrauen zupfen', price: 'ab 12 €' },
      { name: 'Augenbrauen färben', price: 'ab 12 €' },
      { name: 'Wimpern färben', price: 'ab 12 €' },
      { name: 'Gesichts Haarentfernung', price: 'ab 20 €' },
      { name: 'Oberlippe', price: 'ab 5 €' },
      { name: 'Kinn', price: 'ab 5 €' },
    ]
  },
  {
    id: 'kerastase',
    title: 'PFLEGE SERIE KERASTASE',
    items: [
      { name: 'Intensivpflege', price: 'ab 10 €' },
      { name: 'Schnittpflege', price: 'ab 15 €' },
      { name: 'Schnellpflege', price: 'ab 7 €' },
      { name: 'Metal DX', price: 'ab 35 €' },
    ]
  }
];

const TEAM: TeamMember[] = [
  {
    name: 'IBO',
    role: 'MASTER STYLIST',
    description: 'High quality colorist mit einer Leidenschaft für moderne Schnitte und zeitlose Eleganz.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'YASMIN',
    role: 'COLOR SPECIALIST',
    description: 'Expertin für Balayage und kreative Farbtechniken. Verwandelt jedes Haar in ein Kunstwerk.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'EBRU',
    role: 'COSMETIC ARTIST',
    description: 'Spezialisiert auf Make-up und kosmetische Behandlungen für den perfekten Look.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop'
  }
];

const REVIEWS: Review[] = [
  {
    author: 'Romina',
    rating: 5,
    text: 'Wunderbarer Service, das Team ist super freundlich und das Ergebnis ist einfach perfekt!',
    date: 'vor 2 Wochen'
  },
  {
    author: 'Johannes',
    rating: 5,
    text: 'Bester Friseur in Burgdorf. Ibo weiß genau was er tut. Komme immer wieder gerne.',
    date: 'vor 1 Monat'
  },
  {
    author: 'Kristina',
    rating: 5,
    text: 'Yasmin hat meine Haare gerettet! Die Farbe ist genau so geworden wie ich es wollte.',
    date: 'vor 3 Monaten'
  }
];

// --- Components ---

const NavItem = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: (e: React.MouseEvent) => void }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-[11px] font-bold tracking-[0.2em] hover:text-zinc-500 transition-all uppercase relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all group-hover:w-full" />
  </a>
);

const Button = ({ children, variant = 'primary', className = '', href, onClick }: { children: React.ReactNode; variant?: 'primary' | 'outline' | 'ghost'; className?: string; href?: string; onClick?: (e: React.MouseEvent) => void }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 text-[10px] sm:text-[11px] font-black tracking-[0.2em] uppercase transition-all duration-500 rounded-none relative overflow-hidden group cursor-pointer";
  const variants = {
    primary: "bg-black text-white hover:bg-zinc-900",
    outline: "border border-black text-black hover:bg-black hover:text-white",
    ghost: "text-black hover:bg-zinc-100"
  };
  
  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {variant === 'primary' && <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />}
      </span>
      {variant === 'primary' && (
        <motion.div 
          className="absolute inset-0 bg-zinc-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
        />
      )}
    </>
  );

  if (href && href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseStyles} ${variants[variant]} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <a 
      href={href} 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {content}
    </a>
  );
};

const LOOKBOOK_IMAGES = [
  '/lookbook/lookbook-1.jpg',
  '/lookbook/lookbook-2.jpg',
  '/lookbook/lookbook-3.jpg',
  '/lookbook/lookbook-4.jpg',
  '/lookbook/lookbook-5.jpg'
];

interface CarouselItemProps {
  src: string;
  index: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

const CarouselItem: React.FC<CarouselItemProps> = ({ src, index, containerRef }) => {
  const itemRef = React.useRef<HTMLAnchorElement>(null);
  const { scrollXProgress } = useScroll({
    container: containerRef,
    target: itemRef,
    offset: ["start end", "end start"],
    axis: "x"
  });

  const x = useTransform(scrollXProgress, [0, 1], [40, -40]);

  return (
    <motion.a 
      ref={itemRef}
      href={PLANITY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-none w-[80vw] sm:w-[450px] aspect-[3/4] relative overflow-hidden group shadow-2xl snap-center cursor-pointer"
    >
      <motion.img
        style={{ x }}
        src={src}
        alt={`Lookbook ${index}`}
        className="absolute inset-0 w-[120%] h-full object-cover left-[-10%]"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
        <span className="text-white text-[10px] font-black tracking-widest uppercase border-b border-white pb-1">Diesen Look anfragen</span>
      </div>
    </motion.a>
  );
};

const ParallaxCarousel = ({ images }: { images: string[] }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  return (
    <div 
      ref={containerRef}
      className="flex gap-6 overflow-x-auto pb-12 no-scrollbar px-4 sm:px-8 snap-x snap-mandatory"
    >
      {images.map((src, i) => (
        <CarouselItem key={i} src={src} index={i} containerRef={containerRef} />
      ))}
    </div>
  );
};

const HeroHeading = ({ handleSmoothScroll }: { handleSmoothScroll: (e: React.MouseEvent, targetId: string) => void }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  return (
    <motion.div 
      ref={targetRef}
      style={{ opacity, scale, y }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "0px 0px -66% 0px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="space-y-8 sm:space-y-10"
    >
      <div className="space-y-4">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 sm:w-12 h-px bg-zinc-300" />
            <p className="text-[10px] sm:text-[12px] font-black tracking-[0.3em] text-zinc-400 uppercase font-display">EST. 2024 — BURGDORF</p>
          </div>
        </motion.div>
        <h1 className="text-[26px] sm:text-5xl lg:text-7xl font-black tracking-tighter leading-[1.1] sm:leading-[1] font-display">
          <LetterSwapForward label="IHR HAAR." className="justify-start" viewportMargin="0px 0px -66% 0px" triggerOnce={false} />
          <LetterSwapForward label="IHRE GESCHICHTE." className="justify-start" viewportMargin="0px 0px -66% 0px" triggerOnce={false} />
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4">
            <LetterSwapForward label="UNSER" className="justify-start" viewportMargin="0px 0px -66% 0px" triggerOnce={false} />
            <LetterSwapForward label="HANDWERK." className="justify-start text-zinc-300" viewportMargin="0px 0px -66% 0px" triggerOnce={false} />
          </div>
        </h1>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <Button href={PLANITY_URL} className="px-8 sm:px-12 py-4 sm:py-5 shadow-2xl">Termin Buchen</Button>
        <Button variant="outline" className="px-8 sm:px-12 py-4 sm:py-5" href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Preise Ansehen</Button>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [view, setView] = useState<'home' | 'impressum' | 'datenschutz'>('home');
  const [openCategory, setOpenCategory] = useState<string | null>('treatments');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  // Initialize Lenis
  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    setLenis(lenisInstance);

    function raf(time: number) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenisInstance.destroy();
    };
  }, []);

  const handleSmoothScroll = useCallback((e: React.MouseEvent, targetId: string) => {
    if (targetId.startsWith('#') && lenis) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        lenis.scrollTo(target, {
          offset: -80, // Account for fixed header
          duration: 1.5,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        setIsMenuOpen(false);
      }
    }
  }, [lenis]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  if (view === 'impressum') {
    return (
      <div className="min-h-screen bg-white selection:bg-zinc-900 selection:text-white font-sans">
        <header className="fixed top-0 left-0 right-0 z-50 glass py-4 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
            <div className="flex flex-col cursor-pointer" onClick={() => setView('home')}>
              <span className="text-xl sm:text-2xl font-black tracking-tighter leading-none font-display">SPOTLIGHT</span>
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.4em] text-zinc-500 leading-none mt-1">HAIR DESIGN</span>
            </div>
            <button 
              onClick={() => setView('home')}
              className="flex items-center gap-2 text-[11px] font-black tracking-widest uppercase hover:text-zinc-500 transition-colors"
            >
              <ArrowLeft size={14} /> Zurück
            </button>
          </div>
        </header>

        <main className="pt-32 pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-12">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase font-display">Impressum</h1>
            
            <section className="space-y-6 text-zinc-600 leading-relaxed">
              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-sm mb-2">Angaben gemäß § 5 TMG</h2>
                <p>Spotlight Hair Design<br />Vor dem Celler Tor 1<br />31303 Burgdorf</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-sm mb-2">Vertreten durch</h2>
                <p>Ibrahim [Nachname]</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-sm mb-2">Kontakt</h2>
                <p>Telefon: 051369778628<br />E-Mail: hello@spotlight-hair.de</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-sm mb-2">Umsatzsteuer-ID</h2>
                <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />[USt-ID Nummer]</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-sm mb-2">Redaktionell verantwortlich</h2>
                <p>Ibrahim [Nachname]<br />Vor dem Celler Tor 1<br />31303 Burgdorf</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-sm mb-2">EU-Streitschlichtung</h2>
                <p>Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="underline">https://ec.europa.eu/consumers/odr/</a>. Unsere E-Mail-Adresse finden Sie oben im Impressum.</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-sm mb-2">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
                <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
              </div>
            </section>
          </div>
        </main>
        <Footer setView={setView} currentView={view} />
      </div>
    );
  }

  if (view === 'datenschutz') {
    return (
      <div className="min-h-screen bg-white selection:bg-zinc-900 selection:text-white font-sans">
        <header className="fixed top-0 left-0 right-0 z-50 glass py-4 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
            <div className="flex flex-col cursor-pointer" onClick={() => setView('home')}>
              <span className="text-xl sm:text-2xl font-black tracking-tighter leading-none font-display">SPOTLIGHT</span>
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.4em] text-zinc-500 leading-none mt-1">HAIR DESIGN</span>
            </div>
            <button 
              onClick={() => setView('home')}
              className="flex items-center gap-2 text-[11px] font-black tracking-widest uppercase hover:text-zinc-500 transition-colors"
            >
              <ArrowLeft size={14} /> Zurück
            </button>
          </div>
        </header>

        <main className="pt-32 pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-12">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase font-display">Datenschutz</h1>
            
            <section className="space-y-8 text-zinc-600 leading-relaxed text-sm">
              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-base mb-4">1. Datenschutz auf einen Blick</h2>
                <h3 className="font-bold mb-2">Allgemeine Hinweise</h3>
                <p>Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-base mb-4">2. Hosting</h2>
                <p>Wir hosten die Inhalte unserer Website bei folgendem Anbieter:</p>
                <h3 className="font-bold mt-2 mb-1">Externes Hosting</h3>
                <p>Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Dies können v. a. IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Webseitenzugriffe und sonstige Daten, die über eine Website generiert werden, sein.</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-base mb-4">3. Allgemeine Hinweise und Pflichtinformationen</h2>
                <h3 className="font-bold mb-2">Datenschutz</h3>
                <p>Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-base mb-4">4. Datenerfassung auf dieser Website</h2>
                <h3 className="font-bold mb-2">Cookies</h3>
                <p>Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Datenpakete und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem Endgerät gespeichert.</p>
              </div>

              <div>
                <h2 className="text-black font-black uppercase tracking-widest text-base mb-4">5. Plugins und Tools</h2>
                <h3 className="font-bold mb-2">Google Fonts</h3>
                <p>Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten so genannte Google Fonts, die von Google bereitgestellt werden. Beim Aufruf einer Seite lädt Ihr Browser die benötigten Fonts in ihren Browsercache, um Texte und Schriftarten korrekt anzuzeigen.</p>
              </div>
            </section>
          </div>
        </main>
        <Footer setView={setView} currentView={view} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white selection:bg-zinc-900 selection:text-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'glass py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col cursor-pointer"
            onClick={(e) => handleSmoothScroll(e, '#root')}
          >
            <span className="text-xl sm:text-2xl font-black tracking-tighter leading-none font-display">SPOTLIGHT</span>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.4em] text-zinc-500 leading-none mt-1">HAIR DESIGN</span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-10">
            <NavItem href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Services</NavItem>
            <NavItem href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>Über uns</NavItem>
            <NavItem href="#lookbook" onClick={(e) => handleSmoothScroll(e, '#lookbook')}>Lookbook</NavItem>
            <NavItem href="#reviews" onClick={(e) => handleSmoothScroll(e, '#reviews')}>Rezensionen</NavItem>
            <NavItem href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Kontakt</NavItem>
            <Button href={PLANITY_URL} className="ml-6">Online Buchen</Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 hover:bg-zinc-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 bg-white border-t border-zinc-100 p-6 sm:p-8 flex flex-col space-y-6 lg:hidden shadow-2xl overflow-hidden"
            >
              <NavItem href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Services</NavItem>
              <NavItem href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>Über uns</NavItem>
              <NavItem href="#lookbook" onClick={(e) => handleSmoothScroll(e, '#lookbook')}>Lookbook</NavItem>
              <NavItem href="#reviews" onClick={(e) => handleSmoothScroll(e, '#reviews')}>Rezensionen</NavItem>
              <NavItem href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Kontakt</NavItem>
              <Button href={PLANITY_URL} className="w-full">Online Buchen</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
          <FlickeringGrid
            className="z-0 absolute inset-0 size-full opacity-40"
            squareSize={4}
            gridGap={6}
            color="#000000"
            maxOpacity={0.15}
            flickerChance={0.1}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
            <HeroHeading handleSmoothScroll={handleSmoothScroll} />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-[4/5] lg:aspect-[3/4] group"
            >
              <div className="absolute -inset-4 border border-zinc-100 -z-10 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
              <div className="w-full h-full overflow-hidden bg-zinc-100 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" 
                  alt="Salon Interior" 
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-[2s]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Service List */}
        <section id="services" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 sm:py-40">
          <div className="flex flex-col items-center mb-16 sm:mb-24 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -33% 0px" }}
              className="text-3xl sm:text-5xl font-black tracking-tighter uppercase font-display mb-4"
            >
              <LetterSwapForward label="Leistungsübersicht" />
            </motion.h2>
            <p className="text-zinc-500 max-w-md text-sm leading-relaxed">Transparente Preise für exzellentes Handwerk. Wählen Sie Ihre gewünschte Behandlung.</p>
          </div>
          
          <div className="space-y-4">
            {SERVICES.map((cat, idx) => (
              <motion.div 
                key={cat.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border border-zinc-100 overflow-hidden group"
              >
                <button 
                  onClick={() => setOpenCategory(openCategory === cat.id ? null : cat.id)}
                  className="w-full px-6 sm:px-10 py-6 sm:py-8 flex items-center justify-between group hover:bg-zinc-50 transition-colors"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="text-zinc-300 font-display font-black text-xl sm:text-2xl">0{idx + 1}</span>
                    <span className="text-lg sm:text-xl font-black tracking-tight font-display">{cat.title}</span>
                  </div>
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-zinc-200 flex items-center justify-center transition-transform duration-500 ${openCategory === cat.id ? 'rotate-180 bg-black text-white border-black' : ''}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                
                <AnimatePresence>
                  {openCategory === cat.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-10 pb-10 sm:pb-12 pt-2 sm:pt-4 grid md:grid-cols-2 gap-x-20 gap-y-4 sm:gap-y-6">
                        {cat.items.map((item, idx) => (
                          <motion.a 
                            key={idx} 
                            href={PLANITY_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex justify-between items-start border-b border-zinc-100 pb-3 group/item cursor-pointer gap-4"
                          >
                            <div className="flex flex-col min-w-0">
                              <span className="text-sm text-zinc-600 group-hover/item:text-black transition-colors leading-snug">{item.name}</span>
                              <span className="text-[9px] sm:text-[10px] text-zinc-400 font-black uppercase tracking-widest opacity-0 group-hover/item:opacity-100 transition-opacity">Jetzt buchen</span>
                            </div>
                            <span className="text-sm font-black font-display whitespace-nowrap pt-0.5">{item.price}</span>
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 flex flex-col items-center space-y-8"
          >
            <p className="text-zinc-500 text-sm font-medium">Alle Preise verstehen sich als Ab-Preise und können je nach Aufwand variieren.</p>
            <Button href={PLANITY_URL} className="px-16 py-6 shadow-2xl">
              Jetzt Termin auf Planity buchen
            </Button>
          </motion.div>
        </section>

        {/* Team Section */}
        <section id="about" className="bg-zinc-900 text-white py-24 sm:py-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 sm:mb-24 gap-8">
              <div className="space-y-4">
                <p className="text-[10px] sm:text-[11px] font-black tracking-[0.4em] text-zinc-500 uppercase">UNSER TEAM</p>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -33% 0px" }}
                  className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase font-display"
                >
                  <LetterSwapForward label="Das kreative Kollektiv" className="justify-start" />
                </motion.h2>
              </div>
              <p className="text-zinc-400 max-w-sm text-sm leading-relaxed">Unser Team aus Experten vereint jahrelange Erfahrung mit modernsten Techniken für Ihr perfektes Ergebnis.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 sm:gap-12">
              {TEAM.map((member, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="group space-y-6 sm:space-y-8"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-zinc-800 relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 sm:p-8">
                      <Button href={PLANITY_URL} variant="outline" className="w-full border-white text-white hover:bg-white hover:text-black">Termin bei {member.name}</Button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="text-xl sm:text-2xl font-black tracking-tight font-display">{member.name}</h3>
                      <span className="text-[9px] sm:text-[10px] font-black tracking-[0.2em] text-zinc-500 uppercase">{member.role}</span>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{member.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Lookbook */}
        <section id="lookbook" className="py-24 sm:py-40 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-16 sm:mb-24 space-y-8">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -33% 0px" }}
                className="text-3xl sm:text-5xl font-black tracking-tighter uppercase font-display"
              >
                <LetterSwapForward label="Lookbook" />
              </motion.h2>
              <div className="flex justify-center">
                <Button 
                  href="https://www.instagram.com/spotlight_hair_design_burgdorf/" 
                  variant="outline" 
                  className="gap-3"
                >
                  Mehr Fotos auf Instagram <Instagram size={14} />
                </Button>
              </div>
            </div>

            <ParallaxCarousel images={LOOKBOOK_IMAGES} />
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="py-24 sm:py-40 relative overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
            <div className="flex flex-col items-center mb-16 sm:mb-24 space-y-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-black text-black" />)}
              </div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -33% 0px" }}
                className="text-2xl sm:text-5xl font-black tracking-tighter uppercase font-display text-center"
              >
                <LetterSwapForward label="Das sagen unsere Kunden" />
              </motion.h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {REVIEWS.map((review, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 sm:p-10 border border-zinc-100 hover:border-black transition-colors duration-500 flex flex-col justify-between group"
                >
                  <div className="space-y-4 sm:space-y-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-zinc-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-500">
                      <Star size={18} />
                    </div>
                    <p className="text-base sm:text-lg font-medium italic leading-relaxed">"{review.text}"</p>
                  </div>
                  <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-zinc-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm font-black uppercase font-display">{review.author}</span>
                    <span className="text-[9px] sm:text-[10px] font-bold text-zinc-400 uppercase">{review.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-24 text-center">
              <Button href={GOOGLE_REVIEWS_URL} variant="outline" className="gap-3">
                Alle Google Rezensionen <ExternalLink size={14} />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer setView={setView} handleSmoothScroll={handleSmoothScroll} currentView={view} />
    </div>
  );
}

function Footer({ setView, handleSmoothScroll, currentView }: { setView: (v: 'home' | 'impressum' | 'datenschutz') => void; handleSmoothScroll?: (e: React.MouseEvent, targetId: string) => void; currentView: 'home' | 'impressum' | 'datenschutz' }) {
  return (
    <footer id="contact" className="bg-zinc-900 text-white pt-24 sm:pt-40 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-20 mb-24 sm:mb-32">
        <div className="space-y-8 sm:space-y-10">
          <div className="flex flex-col cursor-pointer" onClick={() => setView('home')}>
            <span className="text-2xl sm:text-3xl font-black tracking-tighter leading-none font-display">SPOTLIGHT</span>
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.5em] text-zinc-500 leading-none mt-2">HAIR DESIGN</span>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-zinc-400 leading-relaxed">
              Vor dem Celler Tor 1<br />
              31303 Burgdorf
            </p>
            <div className="flex flex-col gap-2">
              <a href="tel:051369778628" className="text-sm hover:text-zinc-400 transition-colors">T: 05136 9778628</a>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <motion.h4 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-[12px] font-black tracking-[0.4em] uppercase text-zinc-500"
          >
            Quick Links
          </motion.h4>
          <ul className="space-y-4">
            <li><a href="#services" onClick={(e) => handleSmoothScroll?.(e, '#services')} className="text-sm text-zinc-400 hover:text-white transition-colors">Services</a></li>
            <li><a href="#about" onClick={(e) => handleSmoothScroll?.(e, '#about')} className="text-sm text-zinc-400 hover:text-white transition-colors">Über uns</a></li>
            <li><a href="#lookbook" onClick={(e) => handleSmoothScroll?.(e, '#lookbook')} className="text-sm text-zinc-400 hover:text-white transition-colors">Lookbook</a></li>
            <li><a href="#reviews" onClick={(e) => handleSmoothScroll?.(e, '#reviews')} className="text-sm text-zinc-400 hover:text-white transition-colors">Rezensionen</a></li>
            <li><a href="#contact" onClick={(e) => handleSmoothScroll?.(e, '#contact')} className="text-sm text-zinc-400 hover:text-white transition-colors">Kontakt</a></li>
          </ul>
        </div>

        <div className="space-y-8">
          <motion.h4 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-[12px] font-black tracking-[0.4em] uppercase text-zinc-500"
          >
            Öffnungszeiten
          </motion.h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li className="flex justify-between"><span>Mo - Fr</span> <span>10:00 - 19:00</span></li>
            <li className="flex justify-between"><span>Samstag</span> <span>09:30 - 15:00</span></li>
            <li className="flex justify-between"><span>Sonntag</span> <span>Geschlossen</span></li>
          </ul>
        </div>

        <div className="space-y-8">
          <motion.h4 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-[12px] font-black tracking-[0.4em] uppercase text-zinc-500"
          >
            Folgen Sie uns
          </motion.h4>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/spotlight_hair_design_burgdorf/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500">
              <Instagram size={20} />
            </a>
          </div>
          <Button href={PLANITY_URL} className="w-full bg-black text-white hover:bg-zinc-800 border border-white/20">
            <Calendar size={14} className="mr-2" /> Online Buchen
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
        <p className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase text-center md:text-left">© 2024 SPOTLIGHT HAIR DESIGN. ALLE RECHTE VORBEHALTEN.</p>
        <div className="flex gap-4 sm:gap-10">
          {currentView !== 'home' && (
            <button onClick={() => setView('home')} className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase hover:text-white">Home</button>
          )}
          {currentView !== 'impressum' && (
            <button onClick={() => setView('impressum')} className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase hover:text-white">Impressum</button>
          )}
          {currentView !== 'datenschutz' && (
            <button onClick={() => setView('datenschutz')} className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase hover:text-white">Datenschutz</button>
          )}
        </div>
      </div>
    </footer>
  );
}
