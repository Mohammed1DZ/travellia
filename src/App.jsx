import React, { useState, useEffect } from 'react';
import { 
  Plane, 
  MapPin, 
  Phone, 
  Mail, 
  Navigation, 
  Star, 
  Calendar, 
  Users, 
  Compass, 
  ShieldCheck, 
  Globe, 
  ChevronRight,
  Menu,
  X,
  CreditCard,
  MessageSquare,
  Globe as FbIcon,
  Globe as InstaIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-md' : 'bg-transparent py-5'}`}>
      <div className="container flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-accent p-2 rounded-lg">
            <Plane className="text-primary" size={24} />
          </div>
          <span className={`text-2xl font-800 ${isScrolled ? 'text-primary' : 'text-white'}`}>TRAVELLIA</span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 font-500 ${isScrolled ? 'text-text-main' : 'text-white'}`}>
          <a href="#" className="hover:text-accent">Accueil</a>
          <a href="#destinations" className="hover:text-accent">Destinations</a>
          <a href="#offres" className="hover:text-accent">Offres</a>
          <a href="#temoignages" className="hover:text-accent">Avis</a>
          <a href="#contact" className="btn-primary ml-4">Réserver</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} className={isScrolled ? 'text-primary' : 'text-white'} /> : <Menu size={28} className={isScrolled ? 'text-primary' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4 font-500 text-primary">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Accueil</a>
              <a href="#destinations" onClick={() => setIsMobileMenuOpen(false)}>Destinations</a>
              <a href="#offres" onClick={() => setIsMobileMenuOpen(false)}>Offres</a>
              <a href="#temoignages" onClick={() => setIsMobileMenuOpen(false)}>Avis</a>
              <a href="#contact" className="btn-primary text-center" onClick={() => setIsMobileMenuOpen(false)}>Réserver Maintenant</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-primary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000" 
          alt="Travel Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
      </div>

      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-600 mb-6 border border-accent/20">
            Meilleure Agence de Voyage à Oran 🇩🇿
          </span>
          <h1 className="text-white text-5xl md:text-7xl mb-6 leading-tight">
            Explorez le Monde <br />
            <span className="text-accent underline decoration-accent/30">Sans Limites</span>
          </h1>
          <p className="text-white/80 text-lg mb-10 max-w-lg">
            De la Omra spirituelle aux déserts dorés d'Algérie, Travellia transforme vos rêves en souvenirs inoubliables.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary text-lg">
              <Compass size={20} /> Commencer l'Aventure
            </a>
            <a href="#offres" className="btn-outline border-white text-white hover:bg-white hover:text-primary text-lg">
              Voir les Offres
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:block mt-20"
        >
          <div className="glass-panel p-8 rounded-3xl relative">
            <div className="absolute -top-6 -right-6 bg-accent p-4 rounded-2xl shadow-xl transform rotate-12 z-20">
              <Star className="text-primary fill-primary" />
            </div>
            <img 
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800" 
              alt="Destination" 
              className="rounded-2xl w-full h-[380px] object-cover mb-6 shadow-lg"
            />
            <div className="flex justify-between items-center">
              <div>
                <p className="text-primary/60 text-sm font-600 uppercase">Prochaine Destination</p>
                <p className="text-primary text-2xl font-800">Dubaï Luxury 2024</p>
              </div>
              <div className="text-right">
                <p className="text-accent text-xl font-800">185,000 DZD</p>
                <p className="text-primary/60 text-xs">Par personne</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <ShieldCheck size={32} />, title: "Sécurité Totale", desc: "Toutes nos réservations sont garanties et protégées." },
    { icon: <Globe size={32} />, title: "Destinations Globales", desc: "Plus de 50 pays accessibles depuis Oran." },
    { icon: <Users size={32} />, title: "Guide Local", desc: "Des experts passionnés pour vous accompagner." },
    { icon: <CreditCard size={32} />, title: "Paiement Flexible", desc: "Solutions de paiement adaptées au marché algérien." }
  ];

  return (
    <section className="bg-white">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="p-8 rounded-2xl bg-bg-main border border-slate-100 transition-all hover:shadow-lg"
          >
            <div className="text-secondary mb-4">{f.icon}</div>
            <h3 className="text-xl mb-2">{f.title}</h3>
            <p className="text-text-muted text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Packages = () => {
  const packs = [
    { 
      img: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=600",
      tag: "Spirituel",
      title: "Omra Premium 2024",
      price: "195,000 DZD",
      duration: "15 Jours",
      desc: "Prise en charge complète, hôtels proches du Haram."
    },
    { 
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=600",
      tag: "Luxe",
      title: "Dubaï Expérience",
      price: "165,000 DZD",
      duration: "07 Jours",
      desc: "Vols, Visa, Hôtels 5* et excursions incluses."
    },
    { 
      img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600",
      tag: "Aventure",
      title: "Désert Algérien",
      price: "85,000 DZD",
      duration: "05 Jours",
      desc: "Découvrez la magie du Sahara : Taghit et Timimoun."
    }
  ];

  return (
    <section id="offres" className="bg-bg-main">
      <div className="container">
        <div className="section-title">
          <span className="text-secondary font-600 uppercase tracking-widest text-sm">Nos Meilleures Offres</span>
          <h2 className="mt-2">Packages Exclusifs</h2>
          <p>Des voyages conçus sur mesure pour répondre à toutes vos envies d'évasion.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packs.map((p, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-premium group">
              <div className="h-64 overflow-hidden relative">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute top-4 left-4 bg-primary text-white text-xs font-700 px-3 py-1 rounded-full">{p.tag}</span>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center text-text-muted text-sm gap-1">
                    <Calendar size={14} /> {p.duration}
                  </div>
                  <div className="flex items-center text-accent text-sm gap-1">
                    <Star size={14} className="fill-accent" /> 4.9 (120 avis)
                  </div>
                </div>
                <h3 className="text-2xl mb-3">{p.title}</h3>
                <p className="text-text-muted text-sm mb-6">{p.desc}</p>
                <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                  <span className="text-primary font-800 text-xl">{p.price}</span>
                  <button className="text-secondary font-700 flex items-center gap-1 hover:gap-2 transition-all">
                    Détails <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      text: "J’ai voyagé à Dubaï avec cette agence en compagnie de ma mère. Ils se sont occupés de tout dans les règles de l’art. J’ai eu la chance de rencontrer deux personnes formidables, cultivées, passionnées par leur pays et, surtout, par leur métier ❣️",
      author: "Cliente Satisfaite",
      dest: "Dubaï"
    },
    {
      text: "Un voyage familial grandiose !!! Des rencontres formidables, de l émotion, des visites extras, une adaptation à toute épreuve. Un grand merci à Noufel et à son équipe !!! Nous ferons appel à vous pour notre prochain voyage : direction le désert 🏜 …",
      author: "Famille B.",
      dest: "Hoggar/Tassili"
    },
    {
      text: "Je recommande vivement cette agence, très accessible en cas de besoin pendant le voyage. Prise en charge personnalisée par M. Naoufel et son personnel, nous sommes en …",
      author: "M. Ahmed",
      dest: "Turquie"
    },
    {
      text: "Points positifs : très Bon accueil , service complet. Points négatifs : prix de commission au-delà de l'attente.",
      author: "Visiteur",
      dest: "Service Visa"
    }
  ];

  return (
    <section id="temoignages" className="bg-primary overflow-hidden relative">
      <div className="absolute top-0 right-0 p-20 opacity-10">
        <MessageSquare size={300} className="text-white" />
      </div>
      
      <div className="container relative z-10">
        <div className="section-title text-left mb-12">
          <span className="text-accent font-600 uppercase tracking-widest text-sm">Ce Que Disent Nos Clients</span>
          <h2 className="mt-2 text-white">Confiance & Transparence</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl"
            >
              <div className="flex text-accent mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={16} className={idx < 4 ? "fill-accent" : "fill-accent/30"} />
                ))}
              </div>
              <p className="text-white/80 italic mb-6 leading-relaxed text-sm">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center font-800 text-primary">
                  {r.author[0]}
                </div>
                <div>
                  <p className="text-white font-700 text-sm">{r.author}</p>
                  <p className="text-accent/60 text-xs font-500">Voyage {r.dest}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="bg-white">
      <div className="container grid md:grid-cols-2 gap-16">
        <div>
          <span className="text-secondary font-600 uppercase text-sm">Contactez-Nous</span>
          <h2 className="text-4xl mt-3 mb-6">Prêt pour votre <br /><span className="text-secondary">Prochain Voyage ?</span></h2>
          <p className="text-text-muted mb-10">Passez nous voir à notre agence à Oran ou envoyez-nous une demande en ligne. Notre équipe vous répondra dans les 24h.</p>
          
          <div className="space-y-6">
              <a 
                href="https://www.google.com/maps/place/Travellia/data=!4m7!3m6!1s0xd7e63efca1ed5b5:0x243ab9ed1e6e517e!8m2!3d35.69764!4d-0.5895022!16s%2Fg%2F11hdn73ftl!19sChIJtdUeyu9jfg0RflFuHu25OiQ?authuser=0&hl=fr&rclk=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-4 hover:translate-x-2 transition-transform cursor-pointer"
              >
                <div className="bg-bg-main p-4 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-text-muted text-sm">Notre Adresse</p>
                  <p className="text-primary font-700 group-hover:text-secondary transition-colors">Cité USTO, Résidence Les Aurés, Bt B, Bloc B3, Bir El Djir</p>
                </div>
              </a>
            
            <a 
              href="tel:041702139" 
              className="group flex items-center gap-4 hover:translate-x-2 transition-transform cursor-pointer"
            >
              <div className="bg-bg-main p-4 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-text-muted text-sm">Téléphone</p>
                <p className="text-primary font-700 group-hover:text-secondary transition-colors">041 70 21 39</p>
              </div>
            </a>
            
            <a 
              href="mailto:contact@travellia-dz.com" 
              className="group flex items-center gap-4 hover:translate-x-2 transition-transform cursor-pointer"
            >
              <div className="bg-bg-main p-4 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-text-muted text-sm">E-mail</p>
                <p className="text-primary font-700 group-hover:text-secondary transition-colors">contact@travellia-dz.com</p>
              </div>
            </a>
          </div>
        </div>

        <div className="glass-panel p-10 rounded-3xl bg-bg-main/50 border-slate-200">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-600">Nom Complet</label>
                <input type="text" className="w-full p-4 rounded-xl border border-slate-200 focus:border-secondary outline-none bg-white shadow-sm transition-all" placeholder="Votre nom" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-600">Téléphone</label>
                <input type="tel" className="w-full p-4 rounded-xl border border-slate-200 focus:border-secondary outline-none bg-white shadow-sm transition-all" placeholder="05XX XX XX XX" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-600">Destination Souhaitée</label>
              <select className="w-full p-4 rounded-xl border border-slate-200 focus:border-secondary outline-none bg-white shadow-sm transition-all">
                <option>Omra Premium</option>
                <option>Dubaï Luxury</option>
                <option>Désert Algérien</option>
                <option>Turquie / Istanbul</option>
                <option>Autre destination</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-600">Message</label>
              <textarea className="w-full p-4 rounded-xl border border-slate-200 focus:border-secondary outline-none bg-white shadow-sm transition-all h-32" placeholder="Détails de votre projet de voyage..."></textarea>
            </div>
            
            <button className="btn-primary w-full justify-center py-5 text-lg">
              Envoyer la Demande <Navigation size={20} className="rotate-45" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary pt-20 pb-10 text-white">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-accent p-2 rounded-lg">
                <Plane className="text-primary" size={24} />
              </div>
              <span className="text-2xl font-800">TRAVELLIA</span>
            </div>
            <p className="text-white/60 max-w-sm mb-8">
              Votre partenaire de confiance à Oran pour tous vos besoins de voyage, visas, et séjours spirituels. Ensemble, découvrons les merveilles du monde.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-accent hover:text-primary transition-all">
                <FbIcon size={20} />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-accent hover:text-primary transition-all">
                <InstaIcon size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white text-lg mb-6">Liens Rapides</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-accent">Accueil</a></li>
              <li><a href="#destinations" className="hover:text-accent">Destinations</a></li>
              <li><a href="#offres" className="hover:text-accent">Offres Spéciales</a></li>
              <li><a href="#contact" className="hover:text-accent">Réservation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-lg mb-6">Horaires d'Ouverture</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li className="flex justify-between"><span>Samedi - Jeudi</span> <span>09:00 - 18:00</span></li>
              <li className="flex justify-between text-accent"><span>Vendredi</span> <span>Fermé</span></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 text-center text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Travellia Voyage & Tourisme Oran. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <Hero />
      <Features />
      <Packages />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
