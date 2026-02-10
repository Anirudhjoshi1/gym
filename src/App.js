import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import axios from "axios";
import {
  Dumbbell,
  Target,
  Users,
  Calendar,
  Award,
  TrendingUp,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  X,
  ChevronLeft,
  ChevronRight,
  Flame,
  Zap,
  Activity
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import "./App.css";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Animation variants
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const scaleIn = {
  initial: { scale: 0.9, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

// Navbar Component
const Navbar = ({ onBookNow }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-black/50 border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="font-heading text-2xl font-black tracking-tighter">
          <span className="text-neon-lime">NEON</span>{" "}
          <span className="text-white">PULSE</span>
        </div>
        
        <div className="hidden md:flex gap-8 items-center">
          {["programs", "trainers", "membership", "gallery", "contact"].map((item) => (
            <button
              key={item}
              data-testid={`nav-${item}`}
              onClick={() => scrollToSection(item)}
              className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-neon-lime transition-colors"
            >
              {item}
            </button>
          ))}
          <Button
            data-testid="nav-book-trial-btn"
            onClick={onBookNow}
            className="bg-neon-lime text-black font-bold uppercase tracking-wider hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] transition-all duration-300 rounded-full px-6"
          >
            Book Free Trial
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};

// Hero Section
const Hero = ({ onBookNow, onJoinNow }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1756937353486-e3ce5fc25e97"
          alt="Gym atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black"></div>
      </div>

      {/* Radial glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.15)_0%,rgba(5,5,5,0)_70%)]"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="font-heading text-6xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="text-white">Transform Your</span>
            <br />
            <span className="text-neon-lime neon-glow">Body & Mind</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-12 font-body tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Elite training, world-class equipment, expert coaches. Your transformation starts at NEON PULSE.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button
              data-testid="hero-join-now-btn"
              onClick={() => onJoinNow()}
              className="bg-neon-lime text-black font-bold uppercase tracking-wider hover:shadow-[0_0_30px_rgba(204,255,0,0.6)] transition-all duration-300 rounded-full px-10 py-6 text-lg"
            >
              Join Now
            </Button>
            <Button
              data-testid="hero-book-trial-btn"
              onClick={onBookNow}
              variant="outline"
              className="bg-transparent border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 rounded-full px-10 py-6 text-lg font-bold uppercase tracking-wider"
            >
              Book Free Trial
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const [stats, setStats] = useState({ members: 0, trainers: 0, years: 0, classes: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${API}/stats`);
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();
  }, []);

  const statsData = [
    { label: "Active Members", value: stats.members, icon: Users },
    { label: "Expert Trainers", value: stats.trainers, icon: Award },
    { label: "Years Experience", value: stats.years, icon: TrendingUp },
    { label: "Monthly Classes", value: stats.classes, icon: Calendar },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0A0A0A] to-black"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-16">
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            Powered By <span className="text-neon-lime">Excellence</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Join thousands who've transformed their lives at NEON PULSE
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="glass-effect p-8 text-center hover:border-neon-lime/50 transition-all duration-500 group"
              >
                <Icon className="w-10 h-10 mx-auto mb-4 text-neon-lime group-hover:scale-110 transition-transform" />
                <div className="font-heading text-5xl font-black text-white mb-2">
                  {stat.value}+
                </div>
                <div className="text-white/60 uppercase text-sm tracking-widest font-bold">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Programs Section
const ProgramsSection = ({ onBookNow }) => {
  const programs = [
    {
      title: "Strength Training",
      description: "Build muscle and increase power with our expert-led strength programs",
      icon: Dumbbell,
      image: "https://images.unsplash.com/photo-1637870473618-8c9fa7d11f0a"
    },
    {
      title: "HIIT & Cardio",
      description: "High-intensity workouts that torch calories and boost endurance",
      icon: Flame,
      image: "https://images.unsplash.com/photo-1766389088588-21e13679ffa3"
    },
    {
      title: "CrossFit",
      description: "Functional fitness training for peak performance",
      icon: Target,
      image: "https://images.unsplash.com/photo-1713095430982-c7bfee9e3b33"
    },
    {
      title: "Personal Training",
      description: "1-on-1 coaching tailored to your specific goals",
      icon: Zap,
      image: "https://images.unsplash.com/photo-1709315957145-a4bad1feef28"
    },
    {
      title: "Yoga & Recovery",
      description: "Flexibility, mindfulness, and active recovery sessions",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1642267374581-4a15448a4e64"
    },
    {
      title: "Group Classes",
      description: "Motivating group workouts in a high-energy environment",
      icon: Users,
      image: "https://images.unsplash.com/photo-1635778302434-07bbc7ba3dc7"
    }
  ];

  return (
    <section id="programs" className="py-32 relative">
      <div className="absolute inset-0 bg-black"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            Our <span className="text-neon-blue">Programs</span>
          </h2>
          <p className="text-white/60 text-lg">
            Choose your path to greatness
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                data-testid={`program-card-${index}`}
                {...scaleIn}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden glass-effect hover:border-neon-blue/50 transition-all duration-500 cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover grayscale-hover group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                </div>
                
                <div className="p-8">
                  <Icon className="w-12 h-12 text-neon-blue mb-4 group-hover:text-neon-lime transition-colors" />
                  <h3 className="font-heading text-2xl font-bold uppercase tracking-tight text-white mb-3">
                    {program.title}
                  </h3>
                  <p className="text-white/60 mb-6">
                    {program.description}
                  </p>
                  <button
                    data-testid={`program-book-btn-${index}`}
                    onClick={onBookNow}
                    className="text-neon-blue hover:text-neon-lime transition-colors uppercase tracking-widest text-sm font-bold"
                  >
                    Book Now →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Trainers Section
const TrainersSection = () => {
  const trainers = [
    {
      name: "Marcus Steel",
      specialty: "Strength & Conditioning",
      experience: "12 Years",
      image: "https://images.pexels.com/photos/8874407/pexels-photo-8874407.jpeg"
    },
    {
      name: "Sarah Phoenix",
      specialty: "HIIT & Cardio",
      experience: "8 Years",
      image: "https://images.unsplash.com/photo-1709315957145-a4bad1feef28"
    },
    {
      name: "Jake Thunder",
      specialty: "CrossFit & Functional",
      experience: "10 Years",
      image: "https://images.unsplash.com/photo-1756937353486-e3ce5fc25e97"
    }
  ];

  return (
    <section id="trainers" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0A0A0A] to-black"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            Elite <span className="text-neon-lime">Trainers</span>
          </h2>
          <p className="text-white/60 text-lg">
            Learn from the best in the industry
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              data-testid={`trainer-card-${index}`}
              {...scaleIn}
              transition={{ delay: index * 0.15 }}
              className="group relative aspect-[3/4] overflow-hidden glass-effect hover:border-neon-lime/50 transition-all duration-500"
            >
              <img
                src={trainer.image}
                alt={trainer.name}
                className="w-full h-full object-cover grayscale-hover group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-heading text-3xl font-bold uppercase tracking-tight text-white mb-2">
                  {trainer.name}
                </h3>
                <p className="text-neon-lime font-bold uppercase text-sm tracking-widest mb-1">
                  {trainer.specialty}
                </p>
                <p className="text-white/60 text-sm">
                  {trainer.experience} Experience
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Membership Plans
const MembershipSection = ({ onJoinNow }) => {
  const plans = [
    {
      name: "Basic",
      price: "$49",
      period: "/month",
      features: [
        "Gym access (5 days/week)",
        "Standard equipment",
        "Locker room access",
        "Mobile app access"
      ]
    },
    {
      name: "Pro",
      price: "$89",
      period: "/month",
      popular: true,
      features: [
        "Unlimited gym access",
        "All equipment & facilities",
        "2 group classes/week",
        "Nutrition guidance",
        "Mobile app premium"
      ]
    },
    {
      name: "Elite",
      price: "$149",
      period: "/month",
      features: [
        "Everything in Pro",
        "4 personal training sessions",
        "Unlimited group classes",
        "Priority booking",
        "Recovery suite access",
        "Custom meal plans"
      ]
    }
  ];

  return (
    <section id="membership" className="py-32 relative">
      <div className="absolute inset-0 bg-black"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            Membership <span className="text-neon-lime">Plans</span>
          </h2>
          <p className="text-white/60 text-lg">
            Choose the plan that fits your goals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              data-testid={`membership-card-${index}`}
              {...scaleIn}
              transition={{ delay: index * 0.15 }}
              className={`relative flex flex-col glass-effect p-10 hover:scale-105 transition-all duration-300 ${
                plan.popular ? "border-neon-lime border-2" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-lime text-black px-6 py-1 rounded-full font-bold uppercase text-xs tracking-widest">
                  Most Popular
                </div>
              )}
              
              <h3 className="font-heading text-3xl font-bold uppercase tracking-tight text-white mb-4">
                {plan.name}
              </h3>
              
              <div className="mb-8">
                <span className="font-heading text-6xl font-black text-neon-lime">{plan.price}</span>
                <span className="text-white/60 text-lg">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-white/80">
                    <span className="text-neon-lime mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                data-testid={`membership-select-btn-${index}`}
                onClick={() => onJoinNow(plan.name)}
                className={`w-full rounded-full py-6 font-bold uppercase tracking-wider transition-all duration-300 ${
                  plan.popular
                    ? "bg-neon-lime text-black hover:shadow-[0_0_20px_rgba(204,255,0,0.5)]"
                    : "bg-transparent border-2 border-white/20 text-white hover:bg-white/10"
                }`}
              >
                Select Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials
const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "Lost 30lbs in 3 months",
      content: "NEON PULSE changed my life. The trainers are incredible, and the energy is unmatched. I've never felt stronger.",
      rating: 5
    },
    {
      name: "Jordan Kim",
      role: "Marathon Runner",
      content: "The HIIT programs here took my endurance to the next level. Best investment I've made in my fitness journey.",
      rating: 5
    },
    {
      name: "Taylor Morgan",
      role: "Bodybuilding Champion",
      content: "World-class equipment and expert coaching. NEON PULSE is where champions are made.",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0A0A0A] to-black"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            Success <span className="text-neon-blue">Stories</span>
          </h2>
        </motion.div>

        <div className="relative glass-effect p-12 min-h-[300px] flex flex-col justify-center">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex gap-1 mb-6 justify-center">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <span key={i} className="text-neon-lime text-2xl">★</span>
              ))}
            </div>
            
            <p className="text-white/90 text-xl mb-8 text-center leading-relaxed">
              "{testimonials[currentIndex].content}"
            </p>
            
            <div className="text-center">
              <h4 className="font-heading text-2xl font-bold text-white">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-neon-lime uppercase text-sm tracking-widest font-bold">
                {testimonials[currentIndex].role}
              </p>
            </div>
          </motion.div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              data-testid="testimonial-prev-btn"
              onClick={prevTestimonial}
              className="p-3 glass-effect hover:border-neon-lime/50 transition-all rounded-full"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              data-testid="testimonial-next-btn"
              onClick={nextTestimonial}
              className="p-3 glass-effect hover:border-neon-lime/50 transition-all rounded-full"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Gallery Section
const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1713095430982-c7bfee9e3b33",
    "https://images.unsplash.com/photo-1642267374581-4a15448a4e64",
    "https://images.unsplash.com/photo-1635778302434-07bbc7ba3dc7",
    "https://images.unsplash.com/photo-1637870473618-8c9fa7d11f0a",
    "https://images.unsplash.com/photo-1766389088588-21e13679ffa3",
    "https://images.unsplash.com/photo-1756937353486-e3ce5fc25e97"
  ];

  return (
    <section id="gallery" className="py-32 relative">
      <div className="absolute inset-0 bg-black"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            The <span className="text-neon-lime">Facility</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              data-testid={`gallery-image-${index}`}
              {...scaleIn}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-square overflow-hidden glass-effect group cursor-pointer hover:border-neon-lime/50 transition-all duration-500"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover grayscale-hover group-hover:scale-110 transition-all duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
      console.error("Contact form error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0A0A0A] to-black"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div {...fadeUp} className="text-center mb-20">
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase tracking-tighter text-white mb-4">
            Get In <span className="text-neon-blue">Touch</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div {...fadeUp}>
            <h3 className="font-heading text-3xl font-bold text-white mb-8 uppercase">
              Visit Us
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-neon-lime flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white/90 text-lg">
                    123 Pulse Street, Fitness District
                    <br />
                    Los Angeles, CA 90001
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-neon-lime flex-shrink-0" />
                <p className="text-white/90 text-lg">(555) 123-4567</p>
              </div>
              
              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-neon-lime flex-shrink-0" />
                <p className="text-white/90 text-lg">hello@neonpulse.fit</p>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="font-heading text-xl font-bold text-white mb-4 uppercase">
                Follow Us
              </h4>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <button
                    key={i}
                    data-testid={`social-icon-${i}`}
                    className="p-3 glass-effect hover:border-neon-lime/50 hover:shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all rounded-full"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-white/80 uppercase text-sm tracking-widest mb-2 block">
                  Name
                </Label>
                <Input
                  id="name"
                  data-testid="contact-name-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-neon-lime focus:ring-1 focus:ring-neon-lime transition-all duration-300 h-12"
                  placeholder="Your name"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-white/80 uppercase text-sm tracking-widest mb-2 block">
                  Email
                </Label>
                <Input
                  id="email"
                  data-testid="contact-email-input"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-neon-lime focus:ring-1 focus:ring-neon-lime transition-all duration-300 h-12"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-white/80 uppercase text-sm tracking-widest mb-2 block">
                  Phone
                </Label>
                <Input
                  id="phone"
                  data-testid="contact-phone-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-neon-lime focus:ring-1 focus:ring-neon-lime transition-all duration-300 h-12"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-white/80 uppercase text-sm tracking-widest mb-2 block">
                  Message
                </Label>
                <Textarea
                  id="message"
                  data-testid="contact-message-input"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-neon-lime focus:ring-1 focus:ring-neon-lime transition-all duration-300"
                  placeholder="Tell us how we can help..."
                />
              </div>

              <Button
                type="submit"
                data-testid="contact-submit-btn"
                disabled={submitting}
                className="w-full bg-neon-lime text-black font-bold uppercase tracking-wider hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] transition-all duration-300 rounded-full py-6"
              >
                {submitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Booking Dialog
const BookingDialog = ({ open, onOpenChange, selectedProgram }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferred_date: "",
    preferred_time: "",
    program: selectedProgram || "General Trial"
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (selectedProgram) {
      setFormData(prev => ({ ...prev, program: selectedProgram }));
    }
  }, [selectedProgram]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Create a clean copy of form data to avoid circular references
      const cleanFormData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        preferred_date: formData.preferred_date,
        preferred_time: formData.preferred_time,
        program: formData.program
      };
      
      await axios.post(`${API}/bookings`, cleanFormData);
      toast.success("Booking confirmed! Check your email for details.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        preferred_date: "",
        preferred_time: "",
        program: selectedProgram || "General Trial"
      });
      onOpenChange(false);
    } catch (error) {
      toast.error("Booking failed. Please try again.");
      console.error("Booking error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0A0A0A] border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-3xl font-bold uppercase tracking-tight text-neon-lime">
            Book Free Trial
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Name</Label>
            <Input
              data-testid="booking-name-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Email</Label>
            <Input
              data-testid="booking-email-input"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Phone</Label>
            <Input
              data-testid="booking-phone-input"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Program</Label>
            <Input
              data-testid="booking-program-input"
              value={formData.program}
              onChange={(e) => setFormData({ ...formData, program: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Preferred Date</Label>
            <Input
              data-testid="booking-date-input"
              type="date"
              value={formData.preferred_date}
              onChange={(e) => setFormData({ ...formData, preferred_date: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Preferred Time</Label>
            <Input
              data-testid="booking-time-input"
              type="time"
              value={formData.preferred_time}
              onChange={(e) => setFormData({ ...formData, preferred_time: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <Button
            type="submit"
            data-testid="booking-submit-btn"
            disabled={submitting}
            className="w-full bg-neon-lime text-black font-bold uppercase tracking-wider hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] transition-all"
          >
            {submitting ? "Booking..." : "Confirm Booking"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Membership Dialog
const MembershipDialog = ({ open, onOpenChange, selectedPlan }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: selectedPlan || "Pro"
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setFormData(prev => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/memberships`, formData);
      toast.success("Welcome to NEON PULSE! We'll contact you shortly.");
      setFormData({ name: "", email: "", phone: "", plan: selectedPlan || "Pro" });
      onOpenChange(false);
    } catch (error) {
      toast.error("Signup failed. Please try again.");
      console.error("Membership error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={true}>
      <DialogContent forceMount className="bg-[#0A0A0A] border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-3xl font-bold uppercase tracking-tight text-neon-lime">
            Join NEON PULSE
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Name</Label>
            <Input
              data-testid="membership-name-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Email</Label>
            <Input
              data-testid="membership-email-input"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Phone</Label>
            <Input
              data-testid="membership-phone-input"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="bg-white/5 border border-white/10 text-white focus:border-neon-lime"
            />
          </div>

          <div>
            <Label className="text-white/80 uppercase text-xs tracking-widest mb-2 block">Selected Plan</Label>
            <div className="bg-white/5 border border-neon-lime/50 p-4 rounded-lg">
              <p className="font-heading text-2xl font-bold text-neon-lime uppercase">
                {formData.plan}
              </p>
            </div>
          </div>

          <Button
            type="submit"
            data-testid="membership-submit-btn"
            disabled={submitting}
            className="w-full bg-neon-lime text-black font-bold uppercase tracking-wider hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] transition-all"
          >
            {submitting ? "Processing..." : "Complete Signup"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="font-heading text-3xl font-black tracking-tighter mb-4">
          <span className="text-neon-lime">NEON</span>{" "}
          <span className="text-white">PULSE</span>
        </div>
        <p className="text-white/60 text-sm">
          © 2025 NEON PULSE. All rights reserved. Transform Your Body & Mind.
        </p>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [membershipDialogOpen, setMembershipDialogOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");

  const handleBookNow = (program = "General Trial") => {
    setSelectedProgram(program);
    setBookingDialogOpen(true);
  };

  const handleJoinNow = (plan = "Pro") => {
  console.log("Join Now clicked with plan:", plan);
  setSelectedPlan(plan);
  setMembershipDialogOpen(true);
};

  return (
    <div className="App bg-black min-h-screen">
      <Navbar onBookNow={handleBookNow} />
      <Hero onBookNow={handleBookNow} onJoinNow={handleJoinNow} />
      <StatsSection />
      <ProgramsSection onBookNow={handleBookNow} />
      <TrainersSection />
      <MembershipSection onJoinNow={handleJoinNow} />
      <TestimonialsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
      
      <BookingDialog
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
        selectedProgram={selectedProgram}
      />
      
      <MembershipDialog
        open={membershipDialogOpen}
        onOpenChange={setMembershipDialogOpen}
        selectedPlan={selectedPlan}
      />
    </div>
  );
}

export default App;
