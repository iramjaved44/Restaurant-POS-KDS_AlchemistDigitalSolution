import React, { useState } from 'react';
import {
  Bike,
  Clock,
  Star,
  MapPin,
  Phone,
  Mail,
  Flame,
  UtensilsCrossed,
  Sparkles,
  X,
  Search,
  Lock
} from 'lucide-react';

/**
 * Customer-Facing Restaurant Home Page (ARF Flavors)
 * Matches reference layout: Floating pill navbar with Home, Menu, About, Contact & orange Staff Login CTA.
 * Zero table reservation forms/info — clean Pakistani restaurant showcase in Islamabad.
 */
export default function CustomerHome({ menu, onOpenStaffLogin }) {
  const [activeNav, setActiveNav] = useState('Home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);

  const categories = ['All', 'Karahi & BBQ', 'Biryani & Rice', 'Burgers', 'Pizzas', 'Drinks', 'Desserts', 'Deals'];

  const filteredMenu = menu.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const scrollToSection = (sectionId, navName) => {
    setActiveNav(navName);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#120d0a] text-white">
      {/* Floating Pill Navbar matching reference */}
      <header className="sticky top-4 z-40 px-4 sm:px-8">
        <nav className="max-w-6xl mx-auto bg-[#1b1410]/95 backdrop-blur-md border border-[#32261e] rounded-full px-4 sm:px-7 py-3 flex items-center justify-between shadow-2xl">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection('hero-section', 'Home')}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f5b82e] to-[#f96316] flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Flame className="w-5 h-5 text-[#120d0a] fill-current" />
            </div>
            <div>
              <div className="font-display font-extrabold text-lg leading-none tracking-tight text-[#f96316]">
                ARF
              </div>
              <div className="text-[11px] font-medium text-stone-300 tracking-wide">
                Flavors
              </div>
            </div>
          </button>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            {[
              { label: 'Home', target: 'hero-section' },
              { label: 'Menu', target: 'menu-section' },
              { label: 'About', target: 'about-section' },
              { label: 'Contact', target: 'contact-section' }
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.target, item.label)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeNav === item.label
                    ? 'bg-[#f5b82e] text-[#140f0b] shadow-md shadow-amber-500/20'
                    : 'text-stone-200 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Action Button — Staff Login */}
          <button
            onClick={onOpenStaffLogin}
            className="bg-gradient-to-r from-[#f96316] to-[#ea580c] hover:from-[#ff7329] hover:to-[#f96316] text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-orange-600/30 transition-all active:scale-95 inline-flex items-center gap-2"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Staff Login</span>
          </button>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="hero-section"
        className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-20 lg:pt-16 lg:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white">
              Flavor Crafted From The Heart
            </h1>

            <p className="text-lg sm:text-xl font-bold text-stone-100">
              Authentic Homemade &amp; Flavorful
            </p>

            <p className="text-stone-300 text-base leading-relaxed max-w-xl">
              Experience the true taste of Pakistan with handcrafted copper chicken karahi,
              live charcoal BBQ, and royal dum biryani — powered by real-time kitchen precision
              in the heart of Islamabad.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection('menu-section', 'Menu')}
                className="bg-gradient-to-r from-[#f96316] to-[#ea580c] hover:from-[#ff742c] hover:to-[#f96316] text-white font-bold px-8 py-3.5 rounded-full shadow-xl shadow-orange-600/30 transition-all active:scale-95"
              >
                Explore Menu
              </button>
              <button
                onClick={() => scrollToSection('about-section', 'About')}
                className="bg-[#231b16] hover:bg-[#2d231c] border border-[#3a2d24] text-white font-bold px-8 py-3.5 rounded-full transition-all"
              >
                Our Story
              </button>
            </div>

            {/* 3 Metric Info Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4">
              <div className="bg-[#1b1511] border border-[#2d231c] rounded-2xl p-4 text-center hover:border-[#f96316]/40 transition">
                <div className="w-9 h-9 mx-auto mb-2 rounded-xl bg-orange-500/15 text-[#f96316] flex items-center justify-center">
                  <Bike className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm sm:text-base text-white">Delivery</div>
                <div className="text-xs text-stone-400 mt-0.5">30 min</div>
              </div>

              <div className="bg-[#1b1511] border border-[#2d231c] rounded-2xl p-4 text-center hover:border-sky-500/40 transition">
                <div className="w-9 h-9 mx-auto mb-2 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm sm:text-base text-white">Open</div>
                <div className="text-xs text-stone-400 mt-0.5">12 PM – 1 AM</div>
              </div>

              <div className="bg-[#1b1511] border border-[#2d231c] rounded-2xl p-4 text-center hover:border-amber-500/40 transition">
                <div className="w-9 h-9 mx-auto mb-2 rounded-xl bg-amber-500/15 text-[#f5b82e] flex items-center justify-center">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div className="font-bold text-sm sm:text-base text-white">Rated 4.9</div>
                <div className="text-xs text-stone-400 mt-0.5">1.2k+ Reviews</div>
              </div>
            </div>
          </div>

          {/* Right Hero Food Showcase — Updated Pakistani Feast Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#32261e] bg-[#1a130f] shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1100&q=85"
                alt="Authentic Pakistani Copper Karahi & Royal Feast"
                className="w-full h-[380px] sm:h-[450px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120d0a] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-[#19130f]/90 backdrop-blur-md border border-[#382b22] rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#f5b82e]">
                    Chef&apos;s Signature Platter
                  </span>
                  <h3 className="font-bold text-base sm:text-lg text-white">
                    Royal Pakistani Dastarkhwan &amp; Karahi
                  </h3>
                  <p className="text-xs text-stone-400">
                    Slow-simmered spices, fresh green chilies, ginger &amp; live charcoal naan
                  </p>
                </div>
                <div className="text-right shrink-0 pl-3">
                  <span className="text-xs text-stone-400 block">Starting</span>
                  <span className="font-extrabold text-lg text-[#f96316]">PKR 1,850</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU SHOWCASE SECTION */}
      <section id="menu-section" className="py-20 bg-[#16100c] border-t border-[#261d17]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#f5b82e] bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full mb-3">
                <UtensilsCrossed className="w-3.5 h-3.5" /> Pakistani Heritage Kitchen
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                Explore Our Culinary Menu
              </h2>
              <p className="text-stone-400 mt-2 max-w-xl">
                Click any dish to view ingredients, portion sizes, and customization options prepared fresh at our F-7 Markaz kitchen.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search karahi, biryani, burger..."
                className="w-full bg-[#211914] border border-[#352920] rounded-full pl-10 pr-4 py-2.5 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#f96316]"
              />
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#f96316] text-white shadow-lg shadow-orange-600/25'
                    : 'bg-[#211914] text-stone-300 border border-[#32261e] hover:border-[#f96316]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Dish Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMenu.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedDish(item)}
                className="bg-[#1c1511] border border-[#2e231c] hover:border-[#f96316]/60 rounded-2xl overflow-hidden cursor-pointer group transition-all flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#140f0b]/85 backdrop-blur-md text-[#f5b82e] text-xs font-semibold px-3 py-1 rounded-full border border-white/10">
                      {item.category}
                    </span>
                    {!item.available && (
                      <span className="absolute top-3 right-3 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Sold Out Today
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-lg text-white group-hover:text-[#f96316] transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-extrabold text-base text-[#f5b82e] shrink-0">
                        PKR {item.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-stone-400 text-sm mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs text-stone-400 border-t border-[#291f19]">
                  <span>Prep time: ~{item.prepTime} mins</span>
                  <span className="text-[#f96316] font-semibold group-hover:translate-x-1 transition-transform">
                    View Details →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION — Islamabad, Pakistan */}
      <section id="about-section" className="py-20 bg-[#120d0a] border-t border-[#261d17]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#32261e]">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85"
                  alt="Live Charcoal BBQ at ARF Flavors Islamabad"
                  className="w-full h-[380px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-[#140f0b]/90 backdrop-blur-md border border-[#32261e] rounded-2xl p-4">
                  <div className="text-xs text-[#f5b82e] font-bold uppercase tracking-wider">
                    Flagship Kitchen
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    F-7 Markaz (Jinnah Super), Islamabad, Pakistan
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#f96316] bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" /> Our Story &amp; Heritage
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
                Rooted in Pakistani Hospitality, Crafted at the Foothills of Margalla
              </h2>
              <p className="text-stone-300 leading-relaxed">
                Founded in <strong className="text-white">F-7 Markaz, Islamabad</strong>, ARF Flavors brings together timeless family recipes from Lahore, Peshawar, and Multan. Every karahi is cooked fresh in heavy-gauge copper woks over high flame, and our kebabs are grilled over natural oak charcoal.
              </p>
              <p className="text-stone-400 leading-relaxed">
                Whether you are visiting our dining hall on Bhittai Road or ordering a hot meal home across sectors F-6, F-7, F-8, F-10, G-6, or Blue Area, our kitchen guarantees uncompromised freshness and authentic spice balance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-4">
                  <div className="font-extrabold text-2xl text-[#f5b82e]">100%</div>
                  <div className="text-sm font-semibold text-white mt-1">Halal &amp; Fresh Meat</div>
                  <div className="text-xs text-stone-400 mt-0.5">Sourced daily in Islamabad</div>
                </div>
                <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-4">
                  <div className="font-extrabold text-2xl text-[#f96316]">30+</div>
                  <div className="text-sm font-semibold text-white mt-1">Signature Dishes</div>
                  <div className="text-xs text-stone-400 mt-0.5">Karahi, BBQ, Biryani &amp; Fusion</div>
                </div>
                <div className="bg-[#1b1410] border border-[#2f241d] rounded-2xl p-4">
                  <div className="font-extrabold text-2xl text-emerald-400">4.9 ★</div>
                  <div className="text-sm font-semibold text-white mt-1">Guest Satisfaction</div>
                  <div className="text-xs text-stone-400 mt-0.5">Loved by Islamabad foodies</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & LOCATION SECTION (No Reserve Table Form) */}
      <section id="contact-section" className="py-20 bg-[#16100c] border-t border-[#261d17]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5b82e]">
              Visit or Reach Us
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-1">
              Contact &amp; Location
            </h2>
            <p className="text-stone-400 text-sm leading-relaxed mt-2">
              Drop by for dine-in or call our Islamabad counter for takeaway and home delivery across all sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 bg-[#1c1511] border border-[#2f241d] p-6 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-orange-500/15 text-[#f96316] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-base">Restaurant Address</div>
                <div className="text-stone-300 text-sm mt-1 leading-relaxed">
                  Plot 14-B, Bhittai Road, F-7 Markaz (Jinnah Super), Islamabad, ICT, Pakistan
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-[#1c1511] border border-[#2f241d] p-6 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-[#f5b82e] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-base">Phone &amp; WhatsApp</div>
                <div className="text-stone-300 text-sm mt-1 leading-relaxed">
                  +92 (51) 265-4890<br />+92 300 8554920
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-[#1c1511] border border-[#2f241d] p-6 rounded-2xl">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-white text-base">Email &amp; Opening Hours</div>
                <div className="text-stone-300 text-sm mt-1 leading-relaxed">
                  hello@arfflavors.pk<br />Open Daily: 12:00 PM – 1:00 AM
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0e0a08] border-t border-[#241b15] py-8 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">ARF Flavors Islamabad</span>
            <span>• Authentic Pakistani Cuisine</span>
          </div>
          <div>
            F-7 Markaz, Islamabad, Pakistan • © {new Date().getFullYear()} All Rights Reserved
          </div>
        </div>
      </footer>

      {/* Dish Info Modal */}
      {selectedDish && (
        <div
          onClick={() => setSelectedDish(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1c1511] border border-[#35281f] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <div className="relative h-56">
              <img
                src={selectedDish.image}
                alt={selectedDish.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-[#f5b82e] uppercase">
                    {selectedDish.category}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white mt-0.5">
                    {selectedDish.name}
                  </h3>
                </div>
                <div className="font-extrabold text-xl text-[#f96316]">
                  PKR {selectedDish.price.toLocaleString()}
                </div>
              </div>

              <p className="text-stone-300 text-sm leading-relaxed">
                {selectedDish.description}
              </p>

              {selectedDish.variants?.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                    Available Portions
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedDish.variants.map((v) => (
                      <span
                        key={v.name}
                        className="text-xs bg-[#140f0b] border border-[#32261e] px-3 py-1.5 rounded-lg text-stone-200"
                      >
                        {v.name} {v.priceDelta > 0 ? `(+PKR ${v.priceDelta})` : ''}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between border-t border-[#2c211a]">
                <span className="text-xs text-stone-400">
                  Order at our F-7 Counter or call +92 (51) 265-4890
                </span>
                <button
                  onClick={() => setSelectedDish(null)}
                  className="bg-[#f96316] text-white text-sm font-semibold px-5 py-2 rounded-full"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
