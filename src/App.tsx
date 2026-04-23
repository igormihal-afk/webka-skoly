import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  GraduationCap, 
  Palette, 
  Video, 
  History, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight,
  Handshake,
  Utensils,
  ChevronRight,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const schools = [
  {
    title: "Súkromná základná škola",
    description: "Inovatívne vzdelávanie pre moderného žiaka s dôrazom na individuálny prístup.",
    icon: School,
    color: "bg-blue-500",
    link: "https://szs.sslc.sk/",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Súkromné gymnázium",
    description: "Príprava na vysokoškolské štúdium v dynamickom prostredí s rozšíreným vyučovaním jazykov.",
    icon: GraduationCap,
    color: "bg-emerald-500",
    link: "https://sgym.sslc.sk/",
    image: "https://images.unsplash.com/photo-1523050853063-9158946122a2?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Súkromná základná umelecká škola",
    description: "Rozvíjanie talentu a kreativity v umeleckých odboroch pod vedením odborníkov.",
    icon: Palette,
    color: "bg-amber-500",
    link: "https://szus.sslc.sk/",
    image: "https://images.unsplash.com/photo-1547891301-158cd0195882?q=80&w=800&auto=format&fit=crop"
  }
];

const quickLinks = [
  { title: "OZ Študent", icon: Users, link: "https://sslc.sk/oz-student/" },
  { title: "Video prezentácia", icon: Video, link: "https://youtu.be/UMU6W8FvHuY" },
  { title: "História škôl", icon: History, link: "https://sslc.sk/historia-sukromnych-skol/" },
  { title: "Vedenie školy", icon: Users, link: "https://sslc.sk/vedenie-skoly/" },
  { title: "Výberové konanie", icon: ChevronRight, link: "https://sslc.sk/vyberove-konanie/" },
  { title: "Partneri", icon: Handshake, link: "https://sslc.sk/partneri/" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <School size={24} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">SSLC Lučenec</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {['Naše školy', 'O nás', 'Praktické informácie', 'Kontakt'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  className="text-sm font-medium text-neutral-600 hover:text-blue-600 transition-colors"
                >
                  {item}
                </a>
              ))}
              <a 
                href="https://sslc.sk/objednavanie-obedov/"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-900 text-white rounded-full text-sm font-semibold hover:bg-neutral-800 transition-all active:scale-95"
              >
                <Utensils size={16} />
                Obedy
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-neutral-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {['Naše školy', 'O nás', 'Praktické informácie', 'Kontakt'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                    className="block text-lg font-medium text-neutral-900"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <a 
                  href="https://sslc.sk/objednavanie-obedov/"
                  className="flex items-center gap-3 text-lg font-medium text-blue-600"
                >
                  <Utensils size={20} />
                  Objednávanie obedov
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Vzdelanie pre budúcnosť
                </div>
                <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-8 tracking-tight">
                  Budujeme <span className="text-blue-600">priestor</span> pre talent a rast.
                </h1>
                <p className="text-xl text-neutral-600 mb-10 leading-relaxed max-w-xl">
                  Súkromné školy v Lučenci poskytujú komplexné vzdelanie od základov až po umeleckú sebarealizáciu v inšpiratívnom prostredí.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#naše-školy" className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all hover:translate-y-[-2px] shadow-lg shadow-blue-200">
                    Spoznajte naše školy
                  </a>
                  <a href="#kontakt" className="px-8 py-4 bg-white border border-neutral-200 text-neutral-700 rounded-2xl font-bold hover:bg-neutral-50 transition-all">
                    Kontaktujte nás
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1544717297-fa157059a473?q=80&w=1200&auto=format&fit=crop" 
                    alt="School environment"
                    className="w-full h-[600px] object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-100 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Schools Grid */}
        <section id="naše-školy" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6">Naše vzdelávacie inštitúcie</h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Tri piliere vzdelania pod jednou strechou, pripravené formovať osobnosť každého študenta.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {schools.map((school, index) => (
                <motion.div
                  key={school.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-neutral-50 rounded-[2rem] overflow-hidden border border-neutral-100 flex flex-col h-full"
                >
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={school.image} 
                      alt={school.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className={`w-14 h-14 ${school.color} rounded-2xl flex items-center justify-center text-white mb-6 transform -mt-16 relative z-10 shadow-lg`}>
                      <school.icon size={28} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 font-display">{school.title}</h3>
                    <p className="text-neutral-600 mb-8 leading-relaxed">
                      {school.description}
                    </p>
                    <div className="mt-auto pt-6 border-t border-neutral-200">
                      <a 
                        href={school.link} 
                        className="inline-flex items-center gap-2 font-bold text-neutral-900 group-hover:text-blue-600 transition-colors"
                      >
                        Navštíviť stránku <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Info & Links */}
        <section id="o-nás" className="py-24 bg-neutral-900 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl lg:text-5xl font-display font-bold mb-8 leading-tight">
                  Viac než len <br className="hidden md:block" /> klasické vzdelávanie
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickLinks.map((link) => (
                    <a 
                      key={link.title}
                      href={link.link}
                      className="group flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:translate-y-[-2px]"
                    >
                      <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl group-hover:scale-110 transition-transform">
                        <link.icon size={22} />
                      </div>
                      <span className="font-semibold">{link.title}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-tr from-blue-600/20 to-amber-500/20 rounded-[3rem] p-1">
                  <div className="w-full h-full bg-neutral-900 rounded-[2.9rem] flex items-center justify-center p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px]"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 blur-[100px]"></div>
                    
                    <div className="relative z-10 text-center">
                      <div className="mb-8 inline-block p-4 bg-blue-600 text-white rounded-full">
                        <Video size={40} />
                      </div>
                      <h3 className="text-3xl font-display font-bold mb-6">Sledujte našu prezentáciu</h3>
                      <p className="text-neutral-400 mb-10 max-w-sm mx-auto">
                        Nahliadnite do života na našich školách prostredníctvom krátkeho videa.
                      </p>
                      <a 
                        href="https://youtu.be/UMU6W8FvHuY" 
                        target="_blank"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-white text-neutral-900 rounded-full font-bold hover:bg-blue-50 transition-colors"
                      >
                        Spustiť video <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Practical Info */}
        <section id="praktické-informácie" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Ringing Schedule */}
              <div className="bg-neutral-50 rounded-[2.5rem] p-10 border border-neutral-100">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                    <Clock size={24} />
                  </div>
                  <h2 className="text-3xl font-display font-bold">Rozvrh zvonenia</h2>
                </div>
                <div className="space-y-4">
                  {[
                    { slot: '1. hodina', time: '08:00 - 08:45' },
                    { slot: '2. hodina', time: '08:50 - 09:35' },
                    { slot: '3. hodina', time: '09:50 - 10:35' },
                    { slot: '4. hodina', time: '10:45 - 11:30' },
                    { slot: '5. hodina', time: '11:40 - 12:25' },
                    { slot: '6. hodina', time: '12:35 - 13:20' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-4 bg-white rounded-xl border border-neutral-100 shadow-sm">
                      <span className="font-semibold text-neutral-900">{item.slot}</span>
                      <span className="text-blue-600 font-mono font-bold tracking-wider">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map & Practical */}
              <div className="flex flex-col gap-8">
                <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
                  <div className="relative z-10">
                    <Utensils size={48} className="mb-8 opacity-40" />
                    <h2 className="text-3xl font-display font-bold mb-4">Stravovanie</h2>
                    <p className="text-blue-100 text-lg mb-8 opacity-80 leading-relaxed">
                      Zabezpečujeme kvalitnú a vyváženú stravu pre všetkých našich žiakov a pedagogických pracovníkov.
                    </p>
                    <a 
                      href="https://sslc.sk/objednavanie-obedov/"
                      className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold hover:bg-blue-50 transition-all active:scale-95"
                    >
                      Objednať obed <ArrowRight size={20} />
                    </a>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl transition-transform group-hover:scale-110"></div>
                </div>

                <div className="bg-neutral-900 rounded-[2.5rem] p-10 text-white flex-grow">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center">
                      <MapPin size={24} />
                    </div>
                    <h2 className="text-3xl font-display font-bold">Kde nás nájdete</h2>
                  </div>
                  <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                    Sídlo našich škôl sa nachádza v centre Lučenca s výbornou dostupnosťou.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <MapPin size={20} className="text-blue-400" />
                      <span className="font-medium">Gemerská cesta č.1, 984 01 Lučenec</span>
                    </div>
                  </div>
                  <div className="mt-10 rounded-2xl overflow-hidden grayscale contrast-125 opacity-70 h-48 bg-neutral-800 flex items-center justify-center">
                    <span className="text-neutral-500 text-sm italic">Interaktívna mapa čoskoro k dispozícii</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="kontakt" className="bg-neutral-50 py-20 border-t border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-4 gap-12 mb-20">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                    <School size={24} />
                  </div>
                  <span className="font-display font-bold text-2xl tracking-tight">SSLC Lučenec</span>
                </div>
                <p className="text-neutral-600 text-lg mb-10 max-w-md leading-relaxed">
                  Združenie súkromných škôl s dlhou tradíciou a moderným prístupom k edukácii. Formujeme generácie už od roku 2009.
                </p>
                <div className="flex gap-6">
                  <a href="mailto:info@sslc.sk" className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-blue-600 hover:text-white transition-all">
                    <Mail size={20} />
                  </a>
                  <a href="tel:+421" className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-blue-600 hover:text-white transition-all">
                    <Phone size={20} />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider text-neutral-400">Rýchle odkazy</h4>
                <ul className="space-y-4">
                  {schools.map(school => (
                    <li key={school.title}>
                      <a href={school.link} className="text-neutral-600 hover:text-blue-600 font-medium transition-colors">
                        {school.title}
                      </a>
                    </li>
                  ))}
                  <li><a href="https://sslc.sk/oz-student/" className="text-neutral-600 hover:text-blue-600 font-medium transition-colors">OZ Študent</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider text-neutral-400">Dôležité údaje</h4>
                <div className="space-y-6 text-sm">
                  <div>
                    <h5 className="font-bold text-neutral-900 mb-1 leading-none">Gymnázium</h5>
                    <p className="text-neutral-500">IČO: 45024065</p>
                    <p className="text-neutral-500">DIČ: 2022696357</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-neutral-900 mb-1 leading-none">Základná škola</h5>
                    <p className="text-neutral-500">IČO: 564 23 233</p>
                    <p className="text-neutral-500">DIČ: 2122326041</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-neutral-900 mb-1 leading-none">ZUŠ</h5>
                    <p className="text-neutral-500">IČO: 45024049</p>
                    <p className="text-neutral-500">DIČ: 2022696379</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-neutral-500 text-sm">
                © {new Date().getFullYear()} Súkromné školy Lučenec. Všetky práva vyhradené.
              </p>
              <div className="flex gap-8">
                <a href="https://sslc.sk/wp-login.php" className="text-sm font-semibold text-neutral-400 hover:text-neutral-900 transition-colors flex items-center gap-2">
                  Administrácia <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

