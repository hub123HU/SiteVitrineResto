import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  CalendarCheck,
  Car,
  ChefHat,
  ChevronRight,
  Clock,
  ConciergeBell,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  ShoppingBag,
  Star,
  Truck,
  Twitter,
  Utensils,
  X,
} from 'lucide-react';

type FadeInSectionProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

const FadeInSection = ({ children, delay = 0, className = '' }: FadeInSectionProps) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (domRef.current) observer.unobserve(domRef.current);
          }
        });
      },
      { threshold: 0.1 }
    );

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transform transition-all duration-1000 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const menuCategories = [
  {
    title: '🥩 Plats Locaux',
    items: [
      { name: 'Foufou sauce claire/arachide', desc: 'Specialite traditionnelle, viande au choix', price: '3 500 FCFA' },
      { name: 'Pate (Akoume)', desc: 'Accompagnee de sauce ademe ou gboma', price: '2 500 FCFA' },
      { name: 'Spaghetti saute', desc: 'Aux legumes frais et emince de poulet', price: '3 000 FCFA' },
      { name: 'Salade du Chef', desc: 'Mix de crudites, oeuf, avocat de saison', price: '2 000 FCFA' },
    ],
  },
  {
    title: '🦪 Specialites',
    items: [
      {
        name: "Assiette d'Huitres Fraiches",
        desc: 'Servies avec citron et pain beurre (la douzaine)',
        price: '8 000 FCFA',
      },
      { name: 'Huitres gratinees', desc: 'Au fromage et fines herbes', price: '9 500 FCFA' },
      { name: 'Tapas mixtes', desc: 'Petites portions a partager', price: '5 000 FCFA' },
    ],
  },
  {
    title: '🍺 Boissons & Bar',
    items: [
      { name: 'Grand choix de Bieres', desc: 'Pression, locales et importees', price: 'A partir de 1 000 FCFA' },
      { name: 'Vins au verre/bouteille', desc: 'Selection de vins rouges et blancs', price: 'Sur demande' },
      { name: 'Cocktails Maison', desc: 'Avec ou sans alcool', price: '3 500 FCFA' },
      { name: 'Cafe Express / The', desc: 'Pour terminer en douceur', price: '1 000 FCFA' },
    ],
  },
];

const services = [
  { icon: <Package className="h-8 w-8 text-red-900" />, title: 'Livraison sans contact' },
  { icon: <Truck className="h-8 w-8 text-red-900" />, title: 'Livraison classique' },
  { icon: <Car className="h-8 w-8 text-red-900" />, title: 'Service Drive' },
  { icon: <ShoppingBag className="h-8 w-8 text-red-900" />, title: 'Vente a emporter' },
  { icon: <Utensils className="h-8 w-8 text-red-900" />, title: 'Repas sur place' },
  { icon: <ChefHat className="h-8 w-8 text-red-900" />, title: 'Service Traiteur' },
  { icon: <ConciergeBell className="h-8 w-8 text-red-900" />, title: 'Service a table' },
  { icon: <CalendarCheck className="h-8 w-8 text-red-900" />, title: 'Reservations acceptees' },
];

const reviews = [
  {
    name: 'Marc T.',
    text: "Les meilleures huitres de Lome ! L'ambiance est super et le service impeccable. Ouvert 24h/24, c'est un enorme plus.",
    rating: 5,
  },
  {
    name: 'Sophie K.',
    text: "Le foufou est delicieux, comme a la maison. J'adore le cadre pour me detendre apres le travail.",
    rating: 4,
  },
  {
    name: 'Jean-Paul D.',
    text: 'Grand choix de bieres, ideal pour une soiree entre amis. Le personnel est tres accueillant.',
    rating: 4.5,
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="overflow-x-hidden bg-stone-50 font-sans text-gray-800">
      <header
        className={`fixed z-50 w-full transition-all duration-300 ${
          scrolled ? 'bg-white py-2 shadow-md' : 'bg-black/40 py-4 backdrop-blur-sm'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold uppercase tracking-wider ${scrolled ? 'text-red-900' : 'text-white'}`}>
              Chez Oncle Sam
            </span>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#accueil" className={`font-medium transition-colors hover:text-red-600 ${scrolled ? 'text-gray-800' : 'text-white'}`}>
              Accueil
            </a>
            <a href="#apropos" className={`font-medium transition-colors hover:text-red-600 ${scrolled ? 'text-gray-800' : 'text-white'}`}>
              A Propos
            </a>
            <a href="#menu" className={`font-medium transition-colors hover:text-red-600 ${scrolled ? 'text-gray-800' : 'text-white'}`}>
              Menu
            </a>
            <a href="#avis" className={`font-medium transition-colors hover:text-red-600 ${scrolled ? 'text-gray-800' : 'text-white'}`}>
              Avis
            </a>
            <a
              href="#contact"
              className="rounded-full bg-red-900 px-6 py-2 font-medium text-white shadow-lg shadow-red-900/30 transition-colors hover:bg-red-800"
            >
              Reserver
            </a>
          </nav>

          <button
            type="button"
            className={`md:hidden ${scrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Ouvrir le menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col items-center gap-4 border-t border-gray-100 bg-white py-4 shadow-xl md:hidden">
            <a href="#accueil" onClick={() => setIsMenuOpen(false)} className="w-full py-2 text-center font-medium text-gray-800 hover:bg-red-50">
              Accueil
            </a>
            <a href="#apropos" onClick={() => setIsMenuOpen(false)} className="w-full py-2 text-center font-medium text-gray-800 hover:bg-red-50">
              A Propos
            </a>
            <a href="#menu" onClick={() => setIsMenuOpen(false)} className="w-full py-2 text-center font-medium text-gray-800 hover:bg-red-50">
              Menu
            </a>
            <a href="#avis" onClick={() => setIsMenuOpen(false)} className="w-full py-2 text-center font-medium text-gray-800 hover:bg-red-50">
              Avis
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="rounded-full bg-red-900 px-8 py-2 font-medium text-white">
              Reserver
            </a>
          </div>
        )}
      </header>

      <section id="accueil" className="relative flex h-screen items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Ambiance bar lounge restaurant"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </div>

        <div className="relative z-10 mx-auto mt-20 max-w-4xl px-4 text-center">
          <FadeInSection>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md">
              <Star className="h-4 w-4 fill-current text-yellow-400" />
              <span>4.2/5 (13 avis) - Ouvert 24h/24</span>
            </div>
          </FadeInSection>

          <FadeInSection delay={200}>
            <h1 className="mb-4 text-5xl font-bold uppercase tracking-tight text-white md:text-7xl">
              Chez <span className="text-red-500">Oncle Sam</span>
            </h1>
            <p className="mb-8 text-2xl italic text-gray-200 md:text-3xl">"Le gout fait la difference"</p>
          </FadeInSection>

          <FadeInSection delay={400}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#menu" className="w-full rounded-full bg-white px-8 py-4 font-semibold text-black transition-colors hover:bg-gray-100 sm:w-auto">
                Voir le menu
              </a>
              <a
                href="#contact"
                className="w-full rounded-full bg-red-900 px-8 py-4 font-semibold text-white shadow-lg shadow-red-900/40 transition-colors hover:bg-red-800 sm:w-auto"
              >
                Reserver une table
              </a>
              <a
                href="https://wa.me/22891347699"
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-full border-2 border-white bg-transparent px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                Commander
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>

      <section id="apropos" className="bg-white py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col items-center gap-12 lg:flex-row">
            <div className="lg:w-1/2">
              <FadeInSection>
                <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-red-900">A propos de nous</h2>
                <h3 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">Une ambiance decontractee et branchee a Lome</h3>
                <p className="mb-6 text-lg leading-relaxed text-gray-600">
                  Situe a Vakpossito Assigome, <strong>Chez Oncle Sam</strong> est votre nouvelle adresse incontournable. Que vous soyez amateur de
                  nos fameuses huitres, fan de plats locaux genereux ou a la recherche du bar parfait pour vous detendre, notre etablissement vous
                  accueille en continu, 24h/24.
                </p>

                <div className="mb-8 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-red-900" />
                    <span className="font-medium text-gray-700">Ideal pour groupes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-red-900" />
                    <span className="font-medium text-gray-700">Cadre calme</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-red-900" />
                    <span className="font-medium text-gray-700">Adapte aux enfants</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-red-900" />
                    <span className="font-medium text-gray-700">Accueil touristes</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
                  <h4 className="mb-3 text-lg font-bold text-gray-900">Nos points forts :</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-red-900" /> Grand choix de bieres fraiches
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-red-900" /> Parfait pour un diner en solo ou en groupe
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-red-900" /> Bar lounge disponible sur place
                    </li>
                  </ul>
                </div>
              </FadeInSection>
            </div>

            <div className="grid w-full grid-cols-2 gap-4 lg:w-1/2">
              <FadeInSection delay={200} className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Huitres fraiches"
                  className="h-64 w-full rounded-2xl object-cover shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1538481199005-971b22e9e1f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Bieres"
                  className="h-48 w-full rounded-2xl object-cover shadow-lg"
                />
              </FadeInSection>
              <FadeInSection delay={400} className="mt-8 space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Plats locaux africains"
                  className="h-48 w-full rounded-2xl object-cover shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1574096079513-d8259312b785?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Ambiance restaurant"
                  className="h-64 w-full rounded-2xl object-cover shadow-lg"
                />
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-900 py-16 text-white">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInSection>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold">Nos Services</h2>
              <p className="text-gray-400">Nous nous adaptons a vos besoins pour vous offrir la meilleure experience, ou que vous soyez.</p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {services.map((service, idx) => (
              <FadeInSection key={service.title} delay={idx * 100}>
                <div className="group rounded-2xl border border-stone-700 bg-stone-800 p-6 text-center transition-colors hover:border-red-900/50 hover:bg-stone-700">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-stone-900 shadow-lg transition-transform group-hover:scale-110">
                    {service.icon}
                  </div>
                  <h3 className="font-medium text-gray-200">{service.title}</h3>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="bg-stone-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInSection>
            <div className="mb-16 text-center">
              <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-red-900">Notre Carte</h2>
              <h3 className="text-4xl font-bold text-gray-900">Decouvrez nos specialites</h3>
              <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-red-900" />
            </div>
          </FadeInSection>

          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {menuCategories.map((category, idx) => (
              <FadeInSection key={category.title} delay={idx * 200}>
                <div className="relative h-full overflow-hidden rounded-3xl border border-stone-100 bg-white p-8 shadow-xl shadow-stone-200/50">
                  <div className="absolute left-0 top-0 h-2 w-full bg-red-900" />
                  <h4 className="mb-8 border-b border-stone-100 pb-4 text-2xl font-bold text-gray-900">{category.title}</h4>
                  <div className="space-y-6">
                    {category.items.map((item) => (
                      <div key={item.name} className="group">
                        <div className="mb-1 flex items-start justify-between">
                          <h5 className="font-bold text-gray-800 transition-colors group-hover:text-red-900">{item.name}</h5>
                          <span className="ml-4 shrink-0 whitespace-nowrap font-bold text-red-900">{item.price}</span>
                        </div>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={400}>
            <div className="mt-16 text-center">
              <a
                href="https://wa.me/22891347699"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 font-bold text-white transition-colors hover:bg-gray-800"
              >
                <ShoppingBag size={20} />
                Commander a emporter / Livraison
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>

      <section id="avis" className="bg-white py-20">
        <div className="container mx-auto px-4 md:px-8">
          <FadeInSection>
            <div className="mb-12 flex flex-col items-center text-center">
              <div className="mb-2 flex items-center gap-2">
                {[...Array.from({ length: 5 })].map((_, i) => (
                  <Star key={i} className={`h-8 w-8 ${i < 4 ? 'fill-current text-yellow-400' : 'fill-current text-yellow-400/30'}`} />
                ))}
              </div>
              <h2 className="text-3xl font-bold text-gray-900">4,2/5 sur 13 avis</h2>
              <p className="mt-2 text-gray-500">Ce que nos clients disent de nous</p>
            </div>
          </FadeInSection>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
            {reviews.map((review, idx) => (
              <FadeInSection key={review.name} delay={idx * 200}>
                <div className="relative rounded-2xl bg-stone-50 p-8">
                  <div className="absolute -left-4 -top-4 font-serif text-6xl text-red-900/10">"</div>
                  <div className="mb-4 flex">
                    {[...Array.from({ length: 5 })].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(review.rating) ? 'fill-current text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <p className="relative z-10 mb-6 italic text-gray-600">"{review.text}"</p>
                  <div className="font-bold text-gray-900">{review.name}</div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-stone-100 py-20">
        <div className="container mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <FadeInSection>
                <h2 className="mb-2 text-3xl font-bold text-gray-900">Reserver une table</h2>
                <p className="mb-8 text-gray-600">Remplissez le formulaire ou contactez-nous directement.</p>

                <form
                  className="mb-10 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.alert('Demande de reservation envoyee ! Nous vous confirmerons rapidement.');
                  }}
                >
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Votre Nom"
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Telephone"
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="date"
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                    <input
                      type="time"
                      className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>
                  <select className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-900">
                    <option>2 Personnes</option>
                    <option>3 Personnes</option>
                    <option>4 Personnes</option>
                    <option>5+ Personnes (Groupe)</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-red-900 py-4 font-bold text-white shadow-lg shadow-red-900/30 transition-colors hover:bg-red-800"
                  >
                    Confirmer la reservation
                  </button>
                </form>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 rounded-full bg-red-50 p-3 text-red-900">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Adresse</h4>
                      <p className="text-gray-600">
                        Vakpossito Assigome, Lome
                        <br />
                        Code : 65G7+PR Lome
                      </p>
                    </div>
                  </div>
                  <a href="tel:+22891347699" className="-ml-2 flex items-start gap-4 rounded-xl p-2 transition-colors hover:bg-stone-50">
                    <div className="shrink-0 rounded-full bg-red-50 p-3 text-red-900">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Telephone</h4>
                      <p className="font-semibold text-red-900">+228 91 34 76 99</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 rounded-full bg-red-50 p-3 text-red-900">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Horaires d'ouverture</h4>
                      <p className="text-gray-600">Ouvert 24h/24, 7j/7</p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            </div>

            <div className="relative h-96 bg-stone-200 lg:h-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15865.111812836267!2d1.1852!3d6.2269!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTMnMzYuOCJOIDHCsDExJzA2LjciRQ!5e0!3m2!1sfr!2stg!4v1620000000000!5m2!1sfr!2stg"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                title="Carte localisation Chez Oncle Sam"
              />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 transform">
                <a
                  href="https://goo.gl/maps/search/Vakpossito+Assigom%C3%A9,+Lom%C3%A9"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 font-bold text-gray-900 shadow-xl transition-colors hover:bg-gray-50"
                >
                  <MapPin size={20} className="text-red-900" />
                  Obtenir l'itineraire
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-800 bg-black py-12 text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-8 grid gap-8 md:grid-cols-4">
            <div className="col-span-2">
              <h3 className="mb-4 text-2xl font-bold uppercase tracking-wider text-white">
                Chez <span className="text-red-600">Oncle Sam</span>
              </h3>
              <p className="mb-6 max-w-sm text-gray-400">
                Le gout fait la difference. Votre bar-restaurant a huitres de reference a Lome, ouvert de jour comme de nuit pour vous regaler.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 transition-colors hover:bg-red-900">
                  <Facebook size={20} />
                </a>
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 transition-colors hover:bg-red-900">
                  <Instagram size={20} />
                </a>
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 transition-colors hover:bg-red-900">
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-bold">Liens Rapides</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#accueil" className="transition-colors hover:text-white">
                    Accueil
                  </a>
                </li>
                <li>
                  <a href="#menu" className="transition-colors hover:text-white">
                    Notre Menu
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Reservation
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-white">
                    Mentions legales
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-bold">Informations</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Clock size={16} className="text-red-900" /> Ouvert 24h/24
                </li>
                <li className="flex items-center gap-2">
                  <Car size={16} className="text-red-900" /> Parking Gratuit
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={16} className="text-red-900" /> +228 91 34 76 99
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between border-t border-stone-800 pt-8 text-sm text-gray-500 md:flex-row">
            <p>Copyright © {new Date().getFullYear()} Chez Oncle Sam. Tous droits reserves.</p>
            <p className="mt-2 md:mt-0">Design moderne & responsive</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/22891347699"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full bg-green-500 p-4 text-white shadow-2xl transition-transform hover:scale-110 hover:bg-green-600"
        aria-label="Nous contacter sur WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}
