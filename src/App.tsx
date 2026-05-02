/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Heart, 
  Baby, 
  Users, 
  Calendar, 
  ChevronDown, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook,
  Star,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Meet Katie', href: '#meet-katie' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Kind Words', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <img src="input_file_1.png" alt="KW Logo" className="h-10 w-auto group-hover:scale-110 transition-transform duration-300" referrerPolicy="no-referrer" />
          <div className="hidden sm:block">
            <span className="font-serif text-xl tracking-widest text-warm-gray uppercase">Katie Wesson</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-sans text-sm tracking-widest uppercase hover:text-dusty-rose transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#book" 
            className="bg-dusty-rose text-white px-8 py-3 rounded-full text-xs tracking-widest uppercase hover:bg-muted-gold transition-all duration-500 hover:shadow-lg"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-warm-gray"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream/95 backdrop-blur-xl border-b border-dusty-rose/20 overflow-hidden"
          >
            <div className="p-8 flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-2xl"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#book" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-dusty-rose text-white py-4 rounded-full text-sm uppercase tracking-widest"
              >
                Book Your Session
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with warm overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop')" }} // Soft nature placeholder
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cream/40 via-cream/30 to-cream/80" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <img src="input_file_2.png" alt="Katie Wesson Photography" className="h-20 mx-auto mb-10 opacity-80" referrerPolicy="no-referrer" />
          <h1 className="text-5xl md:text-8xl font-serif text-warm-gray mb-8 italic">
            Your Moments Deserve to Last Forever.
          </h1>
          <p className="text-xl md:text-2xl font-sans text-warm-gray/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Fayetteville, NC Photographer — Capturing the real, raw, beautiful moments of your life.
          </p>
          <motion.a 
            href="#book"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-dusty-rose text-white px-12 py-5 rounded-full text-base tracking-widest uppercase hover:bg-muted-gold transition-all duration-500 shadow-xl"
          >
            Book Your Session
          </motion.a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-warm-gray/40 animate-bounce"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const MeetKatie = () => {
  return (
    <section id="meet-katie" className="py-24 px-6 md:py-40 bg-soft-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-4 border border-dusty-rose/30 rounded-[3rem] group-hover:-inset-2 transition-all duration-500" />
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl h-[600px]">
            <img 
              src="input_file_0.png" 
              alt="Katie Wesson" 
              className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-700" 
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative frame */}
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-muted-gold/10 rounded-full blur-3xl -z-10" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-dusty-rose font-serif italic text-2xl block mb-4 tracking-wider">The heart behind the lens</span>
          <h2 className="text-4xl md:text-6xl font-serif text-warm-gray mb-8">Hey, I'm Katie 🤍</h2>
          <div className="space-y-6 text-lg md:text-xl text-warm-gray/80 leading-loose">
            <p>
              I'm the lady behind the camera. I'm a wife, mama of three, Georgia girl, and full-time photographer who genuinely loves what she does.
            </p>
            <p>
              I believe every family, every couple, every moment deserves to be captured beautifully. I'm originally from Georgia and now call Fayetteville, NC home with my beautiful family.
            </p>
            <p className="italic font-serif text-dusty-rose text-2xl">
              "When you book with me, you're not just getting photos — you're getting someone who truly cares about your story."
            </p>
            <p>
              Whether we're exploring a golden field at sunset or capturing the quiet chaos of a newborn's first days, I'm here to find the magic in your everyday. Let's make some memories.
            </p>
          </div>
          <div className="mt-12 flex gap-8">
             <div className="text-center">
                <span className="block text-3xl font-serif text-muted-gold mb-1">350+</span>
                <span className="text-xs uppercase tracking-widest text-warm-gray/60">Sessions Captured</span>
             </div>
             <div className="text-center">
                <span className="block text-3xl font-serif text-muted-gold mb-1">8+</span>
                <span className="text-xs uppercase tracking-widest text-warm-gray/60">Years Experience</span>
             </div>
             <div className="text-center">
                <span className="block text-3xl font-serif text-muted-gold mb-1">100%</span>
                <span className="text-xs uppercase tracking-widest text-warm-gray/60">Heart</span>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Family Sessions',
      desc: 'Real moments, genuine smiles, memories that last.',
      icon: <Users className="text-dusty-rose" size={40} />,
      btn: 'Book Family Session'
    },
    {
      title: 'Couples & Engagement',
      desc: 'Your love story told beautifully.',
      icon: <Heart className="text-dusty-rose" size={40} />,
      btn: 'Book Love Story'
    },
    {
      title: 'Maternity & Newborn',
      desc: 'The most precious chapter deserves the most beautiful photos.',
      icon: <Baby className="text-dusty-rose" size={40} />,
      btn: 'Book Milestone'
    },
    {
      title: 'Mini Sessions',
      desc: 'Perfect for quick updates and holiday cards.',
      icon: <Camera className="text-dusty-rose" size={40} />,
      btn: 'See Dates'
    },
  ];

  return (
    <section id="services" className="py-24 px-6 md:py-40 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-warm-gray mb-6"
          >
            How We Can Capture Your Magic
          </motion.h2>
          <div className="h-1 w-24 bg-muted-gold/30 mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-10 rounded-[2rem] warm-hug-shadow hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center group"
            >
              <div className="mb-6 p-5 bg-heart-pink/30 rounded-full group-hover:bg-heart-pink/50 transition-colors duration-500">
                {item.icon}
              </div>
              <h3 className="text-2xl font-serif text-warm-gray mb-4">{item.title}</h3>
              <p className="text-warm-gray/70 mb-8 leading-relaxed">
                {item.desc}
              </p>
              <a 
                href="#book" 
                className="mt-auto text-xs uppercase tracking-[0.2em] text-dusty-rose font-bold border-b-2 border-transparent hover:border-dusty-rose transition-all pb-1 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-500"
              >
                {item.btn}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PortfolioGallery = () => {
  // Using high-quality placeholders with warm editorial tones
  const images = [
    { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070', h: 'h-80' }, // Wedding hands
    { url: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?q=80&w=2070', h: 'h-[500px]' }, // Field family
    { url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070', h: 'h-[400px]' }, // Couple
    { url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070', h: 'h-96' }, // Baby feet
    { url: 'https://images.unsplash.com/photo-1558021212-51b6ecfa0db9?q=80&w=2083', h: 'h-[450px]' }, // Pregnancy
    { url: 'https://images.unsplash.com/photo-1536640712247-c4544131f4a9?q=80&w=2073', h: 'h-[300px]' }, // Kids running
  ];

  return (
    <section id="portfolio" className="py-24 px-6 md:py-40 bg-soft-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-warm-gray mb-6"
          >
            A Few of My Favorites 🤍
          </motion.h2>
          <p className="text-warm-gray/60 font-sans tracking-widest uppercase text-xs">Portfolio Gallery</p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-3xl"
            >
              <img 
                src={img.url + '&auto=format&fit=crop&w=800'} 
                alt={`Portfolio ${i}`} 
                className={`w-full object-cover ${img.h} transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0`}
              />
              <div className="absolute inset-0 bg-dusty-rose/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="bg-white/90 p-4 rounded-full scale-50 group-hover:scale-100 transition-transform duration-500">
                  <Camera className="text-dusty-rose" size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-2xl font-serif italic text-warm-gray/80">Every gallery tells a story. Yours is next.</p>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "The Miller Family",
      stars: 5,
      text: "Katie is a magician! She captured our kids' true personalities perfectly. We felt so comfortable and the photos are treasures we will keep forever. Literally shed a tear of joy when we saw our gallery! 🤍"
    },
    {
      name: "Sarah & Mike",
      stars: 5,
      text: "Our engagement session was so much fun! We aren't usually comfortable in front of the camera, but Katie made it feel like a double date. She's warm, funny, and incredibly talented. Highly recommend!"
    },
    {
      name: "Jessica P.",
      stars: 5,
      text: "As a first time mama, I was so nervous about my newborn session. Katie was so patient and gentle. She captured the tiny details I never want to forget. She really is a baby whisperer!"
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-6 md:py-40 bg-heart-pink/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
           <Heart className="mx-auto text-dusty-rose mb-6" size={40} />
           <h2 className="text-4xl md:text-6xl font-serif text-warm-gray mb-4">Kind Words from Beautiful Families</h2>
           <p className="text-warm-gray/50 italic capitalize">Real stories from the heart</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((rev, i) => (
            <motion.div 
              key={rev.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-12 rounded-[2.5rem] relative shadow-xl shadow-warm-gray/5"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(rev.stars)].map((_, s) => (
                  <Star key={s} size={16} fill="#C5A059" color="#C5A059" />
                ))}
              </div>
              <p className="text-lg text-warm-gray/80 leading-loose italic mb-8">"{rev.text}"</p>
              <p className="font-serif text-xl text-dusty-rose">— {rev.name}</p>
              <div className="absolute -top-4 -right-4 bg-muted-gold text-white p-4 rounded-full">
                <CheckCircle2 size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InquiryForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    sessionType: '',
    month: '',
    vision: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, send to logic
  };

  if (isSubmitted) {
    return (
      <section id="book" className="py-24 px-6 md:py-40 bg-soft-white">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto text-center p-16 bg-cream border-2 border-dashed border-dusty-rose rounded-[3rem]"
        >
          <div className="w-24 h-24 bg-dusty-rose rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-dusty-rose/20">
            <CheckCircle2 size={48} className="text-white" />
          </div>
          <h2 className="text-4xl font-serif text-warm-gray mb-6">Yay! Inquiry Sent 🤍</h2>
          <p className="text-xl text-warm-gray/80 leading-relaxed mb-8">
            I got your message and I'll be in touch within 24 hours. I can't wait to capture your story! 🤍📸
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="text-dusty-rose uppercase tracking-widest text-sm font-bold border-b-2 border-dusty-rose"
          >
            Send another inquiry
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="book" className="py-24 px-6 md:py-40 bg-soft-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-dusty-rose/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-muted-gold/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-7xl font-serif text-warm-gray mb-6">Let's Capture Your Story 🤍</h2>
          <p className="text-lg md:text-xl text-warm-gray/60 leading-relaxed max-w-2xl mx-auto">
            Fill out the form below and let's start dreaming up your perfect session. I can't wait to hear from you!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl shadow-dusty-rose/5 grid md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-warm-gray/60 mb-3 ml-2">Full Name</label>
              <input 
                required
                type="text" 
                placeholder="First & Last Name"
                className="w-full bg-cream/30 border-b-2 border-stone-100 focus:border-dusty-rose transition-colors py-4 px-4 rounded-xl outline-none"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-warm-gray/60 mb-3 ml-2">Email Address</label>
              <input 
                required
                type="email" 
                placeholder="hello@example.com"
                className="w-full bg-cream/30 border-b-2 border-stone-100 focus:border-dusty-rose transition-colors py-4 px-4 rounded-xl outline-none"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-warm-gray/60 mb-3 ml-2">Phone Number</label>
              <input 
                required
                type="tel" 
                placeholder="(123) 456-7890"
                className="w-full bg-cream/30 border-b-2 border-stone-100 focus:border-dusty-rose transition-colors py-4 px-4 rounded-xl outline-none"
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-warm-gray/60 mb-3 ml-2">Session Type</label>
              <select 
                required
                className="w-full bg-cream/30 border-b-2 border-stone-100 focus:border-dusty-rose transition-colors py-4 px-4 rounded-xl outline-none cursor-pointer"
                onChange={(e) => setFormData({...formData, sessionType: e.target.value})}
              >
                <option value="">Select a Session</option>
                <option value="family">Family Sessions</option>
                <option value="couples">Couples & Engagement</option>
                <option value="maternity">Maternity & Newborn</option>
                <option value="mini">Mini Sessions</option>
                <option value="other">Other Magic</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-warm-gray/60 mb-3 ml-2">Preferred Month</label>
              <select 
                required
                className="w-full bg-cream/30 border-b-2 border-stone-100 focus:border-dusty-rose transition-colors py-4 px-4 rounded-xl outline-none cursor-pointer"
                onChange={(e) => setFormData({...formData, month: e.target.value})}
              >
                <option value="">Select Month</option>
                <option value="asap">As soon as possible!</option>
                <option value="spring">Spring (Mar-May)</option>
                <option value="summer">Summer (Jun-Aug)</option>
                <option value="fall">Fall (Sep-Nov)</option>
                <option value="winter">Winter (Dec-Feb)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-warm-gray/60 mb-3 ml-2">Tell me about your vision</label>
              <textarea 
                rows={4}
                className="w-full bg-cream/30 border-b-2 border-stone-100 focus:border-dusty-rose transition-colors py-4 px-4 rounded-xl outline-none resize-none"
                placeholder="Share any special details or dreams for your session..."
                onChange={(e) => setFormData({...formData, vision: e.target.value})}
              ></textarea>
            </div>
          </div>

          <div className="md:col-span-2 mt-8">
            <button 
              type="submit"
              className="w-full bg-dusty-rose text-white py-6 rounded-full text-lg tracking-widest uppercase hover:bg-muted-gold transition-all duration-500 shadow-xl shadow-dusty-rose/10 flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              Send My Inquiry 🤍
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "How far in advance should I book?",
      a: "For the best availability, I recommend booking 1-2 months in advance, especially for popular weekends or fall foliage! Newborn sessions are best booked while you're still in your second trimester to ensure space around your due date."
    },
    {
      q: "What should we wear?",
      a: "Don't worry, mama! I send out a complete Styling Guide to every client. My general rule is 'coordinate, don't match.' Think layers, textures, and neutral palettes that complement your home's decor."
    },
    {
      q: "How long until I get my photos?",
      a: "I know how exciting it is to see your memories! You'll receive a 'sneak peek' within 48 hours, and your full high-resolution digital gallery will be delivered via email within 3 weeks."
    },
    {
      q: "Do you travel for sessions?",
      a: "I sure do! While I'm based in Fayetteville, NC, I love exploring new locations. Travel within 30 miles is included, and I'm happy to quote for destinations further away or back home in Georgia!"
    },
    {
      q: "What if it rains on our session day?",
      a: "Living in NC, we have to stay flexible! I keep a close eye on the radar. If the weather looks truly uncooperative, we’ll move into my home studio or reschedule to a 'rain date' that works for both of us at no extra charge."
    }
  ];

  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-6 md:py-40 bg-cream">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif text-warm-gray mb-6">Frequently Asked Questions</h2>
          <p className="text-warm-gray/60 italic leading-relaxed">Everything you need to know before we meet!</p>
        </div>

        <div className="space-y-6">
          {faqs.map((item, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <button 
                onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-8 text-left group"
              >
                <span className={`text-xl font-serif transition-colors duration-300 ${activeIdx === i ? 'text-dusty-rose' : 'text-warm-gray'}`}>
                  {item.q}
                </span>
                <div className={`p-2 rounded-full transition-all duration-300 ${activeIdx === i ? 'bg-dusty-rose text-white rotate-180' : 'bg-cream text-dusty-rose'}`}>
                  <ChevronDown size={20} />
                </div>
              </button>
              <AnimatePresence>
                {activeIdx === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 text-warm-gray/70 leading-loose text-lg border-t border-cream mx-8">
                       {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-warm-gray text-cream py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="space-y-4">
            <img src="input_file_1.png" alt="KW Logo" className="h-16 w-auto mx-auto md:mx-0 filter brightness-200" referrerPolicy="no-referrer" />
            <h3 className="text-3xl font-serif">Katie Wesson Photography</h3>
            <p className="tracking-[0.2em] text-xs uppercase opacity-60">
              Capturing your real, beautiful moments — one frame at a time 🤍
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
             <div className="flex gap-6">
                <a href="#" className="hover:text-heart-pink transition-colors"><Instagram size={28} /></a>
                <a href="#" className="hover:text-heart-pink transition-colors"><Facebook size={28} /></a>
                <a href="mailto:hello@katiewesson.com" className="hover:text-heart-pink transition-colors"><Mail size={28} /></a>
             </div>
             <div className="space-y-2 opacity-60 text-sm tracking-wide">
                <p className="flex items-center gap-2 justify-center md:justify-end">
                  <MapPin size={14} /> Fayetteville, North Carolina & Beyond
                </p>
                <p className="flex items-center gap-2 justify-center md:justify-end">
                  <Phone size={14} /> (910) 555-0123
                </p>
             </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-cream/10 text-center text-xs opacity-40 uppercase tracking-widest">
          <p>© 2025 Katie Wesson Photography. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main Page Structure ---

export default function App() {
  return (
    <div className="selection:bg-heart-pink selection:text-dusty-rose">
      <Navbar />
      <Hero />
      <MeetKatie />
      <Services />
      <PortfolioGallery />
      <Testimonials />
      <InquiryForm />
      <FAQ />
      <Footer />
    </div>
  );
}

