/**
 * STANDARD template — edit ALL site content here only.
 * Do not change HTML/CSS for copy; update this file.
 */
const SITE_CONFIG = {
  businessName: "Your Business Name",
  tagline: "Quality service you can trust",

  phone: "0000000000",
  address: "123 Main Street, City, State — PIN",
  timing: "Mon–Sat: 9:00 AM – 7:00 PM · Sun: Closed",

  about:
    "We focus on clear communication, dependable service, and results that help you grow. Whether you serve customers in person or online, we make every interaction straightforward and professional.\n\nOur team keeps standards high and listens to what you need—so you always know what to expect.",

  hero: {
    desktopImage: "images/hero-desktop.jpg",
    mobileImage: "images/hero-mobile.jpg",
    heading: "Professional Websites for Every Business",
    subtext:
      "Perfect for gyms, salons, restaurants, clinics, coaching centers and more.",
    primaryButton: "Get Website Now",
    secondaryButton: "View Demo",
    /** Anchor ID for secondary button (e.g. #services, #gallery) */
    secondaryButtonTarget: "#services",
    /** Anchor ID for primary CTA (e.g. #contact) */
    primaryButtonTarget: "#contact",
  },

  services: [
    {
      title: "Consultation",
      description:
        "We understand your goals and recommend a clear plan that fits your timeline and budget.",
    },
    {
      title: "Custom Setup",
      description:
        "Structured layouts, fast loading pages, and content you can update without hassle.",
    },
    {
      title: "Ongoing Support",
      description:
        "Reliable help when you need changes, updates, or quick fixes—so you stay focused on work.",
    },
    {
      title: "Growth Ready",
      description:
        "Built to scale: add services, photos, and offers as your business evolves.",
    },
  ],

  testimonials: [
    {
      name: "Client One",
      role: "Owner",
      quote:
        "Professional, punctual, and easy to work with. Exactly what we needed to present our business online.",
    },
    {
      name: "Client Two",
      role: "Manager",
      quote:
        "Clean design and clear communication from start to finish. Highly recommend.",
    },
    {
      name: "Client Three",
      role: "Director",
      quote:
        "Our customers find us faster and the site reflects who we are. Great experience overall.",
    },
  ],

  gallery: [
    { src: "images/img1.jpg", alt: "Gallery image one" },
    { src: "images/img2.jpg", alt: "Gallery image two" },
  ],

  ctaText: "Get your business online with a professional website today",
  ctaButtonText: "Get Started",
  ctaButtonTarget: "#contact",

  /** WhatsApp country code without + (default India 91); messages open with this prefix */
  whatsappCountryCode: "91",
  whatsappDefaultMessage: "Hi, I would like to know more about your services.",

  sections: {
    servicesTitle: "Our Services",
    aboutTitle: "About Us",
    galleryTitle: "Gallery",
    testimonialsTitle: "What Clients Say",
    contactTitle: "Contact",
  },
};
