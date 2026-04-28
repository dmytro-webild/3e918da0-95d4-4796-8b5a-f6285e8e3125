"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="subtle-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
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
          name: "Games",
          id: "features",
        },
        {
          name: "Insights",
          id: "blog",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="GameQuest"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Unleash Your Inner Gamer"
      description="Discover the latest trends, deep-dive lore, and expert trivia on the most popular titles across every platform."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@gamer01",
          testimonial: "The best trivia site I've ever found!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-playing-video-games-smartphone-tilt-body-tap-mobile-screen-standing-joyful-whi_1258-159243.jpg",
        },
        {
          name: "Sarah P.",
          handle: "@proplayer",
          testimonial: "Absolutely obsessed with these game insights.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/gamer-woman-playing-video-games-console-using-controller-joysticks-sitting-couch-front-tv-excited-determined-person-relaxing-gaming-with-wireless-controller-having-fun-winning_482257-14375.jpg",
        },
        {
          name: "Marcus L.",
          handle: "@loremaster",
          testimonial: "The lore breakdowns are top tier.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/photographer-hold-digital-camera-looking-white-display_158595-5718.jpg",
        },
        {
          name: "Elena K.",
          handle: "@streamergirl",
          testimonial: "My daily dose of gaming news.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/black-teen-smiling-girl-headset-playing-video-games-video-game-club-with-blue-red-illumination_1268-24596.jpg",
        },
        {
          name: "Tom B.",
          handle: "@casualgamer",
          testimonial: "Fun facts for every game I play.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-pretty-woman-outdoor_624325-3811.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/gaming-setup-with-rgb-keyboard_23-2149829133.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/futuristic-technology-hologram_23-2151917423.jpg",
          alt: "Futuristic technology hologram",
        },
        {
          src: "http://img.b2bpic.net/free-photo/e-sports-winner-trophy-standing-stage_1419-2793.jpg",
          alt: "E Sports Winner Trophy Standing on a Stage",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cozy-urban-loft-apartment-with-contemporary-home-office-setup_482257-119754.jpg",
          alt: "Cozy urban loft apartment",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-playing-sf-shooter-videogame-computer-talking-into-headset-with-friends_482257-104108.jpg",
          alt: "Man playing shooter game",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pov-young-man-clapping-after-his-victory-while-playing-online-shooter-games_482257-17352.jpg",
          alt: "Young man clapping after victory",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Level Up Your Knowledge",
        },
        {
          type: "text",
          text: "Daily Trivia Quizzes",
        },
        {
          type: "text",
          text: "Deep Lore Analysis",
        },
        {
          type: "text",
          text: "Latest Gaming Trends",
        },
        {
          type: "text",
          text: "Community Insights",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Who We Are"
      title="Deep Lore Enthusiasts"
      description="We are a dedicated team of gamers who love discovering hidden mechanics, obscure lore, and trivia that connects the gaming community."
      subdescription="From classic arcade hits to modern AAA blockbusters, we cover everything with passion."
      icon={Star}
      imageSrc="http://img.b2bpic.net/free-photo/bearded-man-navy-t-shirt-using-smartphone-playing-games-looking-surprised-excited-standing-pink-wall_141793-81856.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Game Lore",
          description: "Dive deep into the stories behind your favorite worlds.",
          imageSrc: "http://img.b2bpic.net/free-photo/bigfoot-represented-neon-glow_23-2151322850.jpg",
        },
        {
          title: "Trivia Central",
          description: "Test your knowledge with our daily quizzes.",
          imageSrc: "http://img.b2bpic.net/free-vector/neon-icon-bingo-card_1262-15626.jpg",
        },
        {
          title: "New Releases",
          description: "Keep updated with the hottest game launches.",
          imageSrc: "http://img.b2bpic.net/free-photo/cybernetic-warrior-neon-lit-server-room_23-2152031312.jpg",
        },
      ]}
      title="Explore Our Hub"
      description="Everything a gamer needs to stay in the loop."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1.2M",
          title: "Total Trivia Points",
          description: "Earned by users.",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-with-bright-neon-colors_23-2151204900.jpg",
        },
        {
          id: "m2",
          value: "500+",
          title: "Games Covered",
          description: "Detailed guides.",
          imageSrc: "http://img.b2bpic.net/free-photo/intricate-3d-cross-with-bright-lights_23-2151004869.jpg",
        },
        {
          id: "m3",
          value: "25k",
          title: "Active Members",
          description: "Community size.",
          imageSrc: "http://img.b2bpic.net/free-photo/spaceman-riding-horse-outer-space-neon-style_23-2151605196.jpg",
        },
      ]}
      title="Gaming by the Numbers"
      description="Our community is growing rapidly."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      title="Latest Chronicles"
      description="Read our latest articles and gaming analysis."
      blogs={[
        {
          id: "b1",
          category: "News",
          title: "The Evolution of 8-Bit",
          excerpt: "How pixel art became iconic.",
          imageSrc: "http://img.b2bpic.net/free-photo/8-bit-graphics-pixels-scene-with-nature_23-2151120923.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-man-playing-videogame_23-2149349990.jpg",
          date: "Jan 12, 2025",
        },
        {
          id: "b2",
          category: "Esports",
          title: "The Rise of Global Arenas",
          excerpt: "The esports phenomenon explained.",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-art-style-theatre-stage_23-2151556014.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-photo/young-hipster-handsome-bearded-man-sitting-couch-home-listening-music-headphones_285396-1437.jpg",
          date: "Jan 15, 2025",
        },
        {
          id: "b3",
          category: "Mobile",
          title: "Why Mobile Games Thrive",
          excerpt: "The simplicity of touch controls.",
          imageSrc: "http://img.b2bpic.net/free-vector/win-lose-ui-game-wooden-screen-design-vector_107791-18888.jpg",
          authorName: "Admin",
          authorAvatar: "http://img.b2bpic.net/free-photo/gamer-winning-losing-video-games-console-tournament_482257-121988.jpg",
          date: "Jan 20, 2025",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Amazing content",
          quote: "The trivia section is genuinely addictive.",
          name: "Sarah",
          role: "Fan",
          imageSrc: "http://img.b2bpic.net/free-photo/man-playing-with-controller-couch_23-2149005172.jpg",
        },
        {
          id: "t2",
          title: "Very Informative",
          quote: "I learned more lore here than in the game itself.",
          name: "Mark",
          role: "Gamer",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-playing-game-close-up_23-2149005167.jpg",
        },
        {
          id: "t3",
          title: "Essential site",
          quote: "A must-bookmark for any serious player.",
          name: "Lara",
          role: "Pro",
          imageSrc: "http://img.b2bpic.net/free-photo/esports-championship-background-3d-illustration_1419-2785.jpg",
        },
        {
          id: "t4",
          title: "Incredible lore",
          quote: "Deep dives are spot on.",
          name: "David",
          role: "Reader",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-pink-hair-playing-videogame_23-2148969210.jpg",
        },
        {
          id: "t5",
          title: "Daily habit",
          quote: "I come back every single day for updates.",
          name: "Jenny",
          role: "User",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-female-scandinavian-viking_23-2151707110.jpg",
        },
      ]}
      title="Community Voices"
      description="Hear what our active community members are saying."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Is trivia daily?",
          content: "Yes, we release a new quiz every single day.",
        },
        {
          id: "f2",
          title: "Can I suggest topics?",
          content: "Absolutely, contact us to suggest new games.",
        },
        {
          id: "f3",
          title: "Is the blog free?",
          content: "Yes, all content is completely free to read.",
        },
      ]}
      sideTitle="Got Questions?"
      sideDescription="Check our FAQ for answers."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Contact Us"
      title="Join the Community"
      description="Sign up for our newsletter to get weekly game updates straight to your inbox."
      buttons={[
        {
          text: "Subscribe Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/abstract-bokeh-night-with-city-neon-lights_23-2148328098.jpg"
      logoText="GameQuest"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Blog",
              href: "#blog",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
