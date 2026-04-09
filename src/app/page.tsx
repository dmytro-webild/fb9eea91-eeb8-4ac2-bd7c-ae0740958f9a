"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="LuxeDrop"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      title="Curated Luxury, Delivered to You."
      description="Experience our handpicked selection of premium goods, crafted for the discerning minimalist."
      kpis={[
        {
          value: "20K+",
          label: "Happy Customers",
        },
        {
          value: "4.9",
          label: "Average Rating",
        },
        {
          value: "150+",
          label: "Countries Served",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Shop Collection",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/elderly-businesswoman-coat-outside-cafe_1303-19475.jpg"
      imageAlt="Luxury home atmosphere"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-smiling_1187-3196.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businesswoman-with-arms-crossed_23-2148170961.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-handsome-man-with-beard-looking-thoughtful-upper-left-corner-imaging-smiling-white_1258-111693.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-male-candidate-communicating-with-member-human-resource-team-job-interview-office_637285-6920.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-brunette-woman-model-pink-costume-with-no-makeup-isolated-gray_158538-12800.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Trusted by 20,000+ happy customers worldwide."
      marqueeItems={[
        {
          type: "text",
          text: "Quality Guaranteed",
        },
        {
          type: "text",
          text: "Fast Global Shipping",
        },
        {
          type: "text",
          text: "Concierge Support",
        },
        {
          type: "text",
          text: "Sustainable Sourcing",
        },
        {
          type: "text",
          text: "Ethical Curation",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Philosophy of Quality."
      description="At LuxeDrop, we believe in less but better. We curate only the finest items that blend form, function, and enduring beauty into your daily life."
      imageSrc="http://img.b2bpic.net/free-photo/decoration-living-room_169016-5365.jpg?_wi=1"
      imageAlt="Minimalist decor"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          tag: "Quality",
          title: "Artisanal Craft",
          subtitle: "Sourced with care",
          description: "Every item is vetted for superior craftsmanship and durability.",
          imageSrc: "http://img.b2bpic.net/free-photo/transparent-glass-shadow_23-2148879032.jpg",
        },
        {
          tag: "Speed",
          title: "Global Logistics",
          subtitle: "Fast and safe",
          description: "We ensure your premium goods arrive securely to your doorstep, worldwide.",
          imageSrc: "http://img.b2bpic.net/free-photo/decoration-living-room_169016-5365.jpg?_wi=2",
        },
        {
          tag: "Service",
          title: "Concierge Care",
          subtitle: "We are here for you",
          description: "Our dedicated support team provides 24/7 assistance for all your inquiries.",
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-jojoba-oil-arrangement_23-2149047718.jpg",
        },
      ]}
      title="Why Choose LuxeDrop?"
      description="We don't just dropship, we curate. Discover the difference of premium standards."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Chronos",
          name: "Minimalist Watch",
          price: "$299",
          rating: 5,
          reviewCount: "1.2k",
          imageSrc: "http://img.b2bpic.net/free-photo/view-luxurious-golden-ring-with-transparent-glass_23-2150329681.jpg",
        },
        {
          id: "2",
          brand: "Sartorial",
          name: "Leather Wallet",
          price: "$89",
          rating: 4,
          reviewCount: "850",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-autumn-adventure-elements_23-2148634135.jpg",
        },
        {
          id: "3",
          brand: "Ethereal",
          name: "Silk Scarf",
          price: "$120",
          rating: 5,
          reviewCount: "430",
          imageSrc: "http://img.b2bpic.net/free-photo/white-beige-wedding-shoes-circled-around-engagement-ring-middle_8353-10521.jpg",
        },
        {
          id: "4",
          brand: "Aura",
          name: "Scented Candle",
          price: "$45",
          rating: 4,
          reviewCount: "2.1k",
          imageSrc: "http://img.b2bpic.net/free-photo/christmas-still-life-with-aroma-diffuser-moisturizing-air-copy-space_169016-42659.jpg",
        },
        {
          id: "5",
          brand: "Archive",
          name: "Leather Journal",
          price: "$65",
          rating: 5,
          reviewCount: "920",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-notebook_23-2147986558.jpg",
        },
        {
          id: "6",
          brand: "Ceramica",
          name: "Modern Mug",
          price: "$30",
          rating: 5,
          reviewCount: "670",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-strong-espresso-table-cafe-vintage-color-film-noise-grain-vertical-frame-selective-focus-idea-screensaver-menu-article-about-coffee_166373-2995.jpg",
        },
      ]}
      title="Our Signature Collection"
      description="A refined selection of essential goods for your refined life."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          title: "Stunning quality",
          quote: "The products are even better in person. LuxeDrop delivers on their promise of premium quality.",
          name: "Sarah Miller",
          role: "Architect",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-smiling_1187-3196.jpg",
        },
        {
          id: "2",
          title: "Best experience",
          quote: "Seamless ordering, beautiful packaging, and high-quality items. Will be ordering again.",
          name: "Elena Ross",
          role: "Creative Director",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businesswoman-with-arms-crossed_23-2148170961.jpg",
        },
        {
          id: "3",
          title: "Exceptional service",
          quote: "Truly premium curation. Every piece I’ve bought feels special and deliberate.",
          name: "James Chen",
          role: "Entrepreneur",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-handsome-man-with-beard-looking-thoughtful-upper-left-corner-imaging-smiling-white_1258-111693.jpg",
        },
        {
          id: "4",
          title: "Elegant and refined",
          quote: "My go-to store for gifts and personal essentials. Always a sophisticated choice.",
          name: "Alice Wang",
          role: "Stylist",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-male-candidate-communicating-with-member-human-resource-team-job-interview-office_637285-6920.jpg",
        },
        {
          id: "5",
          title: "Perfect addition",
          quote: "The aesthetic is unmatched. I love the minimalist approach to every product listed.",
          name: "Mark Evans",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-brunette-woman-model-pink-costume-with-no-makeup-isolated-gray_158538-12800.jpg",
        },
      ]}
      title="What Our Clients Say"
      description="Excellence in service, defined by those who know it best."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Vogue Living",
        "Design Daily",
        "Minimalist Trends",
        "Architectural Digest",
        "Luxury Focus",
      ]}
      title="As Featured In"
      description="Recognized by industry leaders for our commitment to quality curation."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Let's Connect"
      title="Join the Elite List"
      description="Get exclusive early access to our limited collections and seasonal curation events."
      buttons={[
        {
          text: "Subscribe Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="LuxeDrop"
      copyrightText="© 2025 | LuxeDrop, Inc."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
