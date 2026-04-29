import logo from './assets/Logo.png';
import heroImg from './assets/heroImg.png'; 
import featuresImg from './assets/features.png';
import mapImg from './assets/mapImg.png';
import netflix from './assets/netflix.png';
import reddit from './assets/reddit.png';
import amazon from './assets/amazon.png';
import discord from './assets/discord.png';
import spotify from './assets/spotify.png';
import user1 from './assets/user1.png'; // Viezh Robert uchun
import user2 from './assets/user2.png'; // Yessica Christy uchun
import user3 from './assets/user3.png'; // Kim Young Jou uchun
import { FaUser, FaMapMarkerAlt, FaServer } from 'react-icons/fa';
// Komponentlarni import qilish
import Header from './components/header/Header';
import Hero from './components/hero/Hero';
import Stats from './components/stats/Stats';
import Features from './components/features/Features';
import Pricing from './components/pricing/Pricing';
import GlobalNetwork from './components/global/GlobalNetwork';
import Testimonials from './components/testimonials/Testimonials'; // Qo'shildi
import Subscribe from './components/subscribe/Subscribe';
import Footer from './components/footer/Footer';

const nav_menu = [
  { title: 'About', link: '/about' },
  { title: 'Features', link: '/features' },
  { title: 'Pricing', link: '/pricing' },
  { title: 'Testimonials', link: '/testimonials' },
  { title: 'Help', link: '/help' },
];

const btns = ["Sign In", "Sign Up"];

const hero_content = {
  title: "Want anything to be easy with LaslesVPN.",
  desc: "Provide a network for all your needs with ease and fun using LaslesVPN discover interesting features from us.",
  btnText: "Get Started"
};

const stats_data = [
  { id: 1, count: "90+", label: "Users", icon: <FaUser /> },
  { id: 2, count: "30+", label: "Locations", icon: <FaMapMarkerAlt /> },
  { id: 3, count: "50+", label: "Servers", icon: <FaServer /> },
];

const features_list = [
  "Powerfull online protection.",
  "Internet without borders.",
  "Supercharged VPN",
  "No specific time limits."
];

const pricing_plans = [
  {
    title: "Free Plan",
    features: ["Unlimited Bandwitch", "Encrypted Connection", "No Traffic Logs", "Works on All Devices"],
    price: "Free",
    buttonText: "Select",
    isRecommended: false
  },
  {
    title: "Standard Plan",
    features: ["Unlimited Bandwitch", "Encrypted Connection", "Yes Traffic Logs", "Works on All Devices", "Connect Anyware"],
    price: "$9 / mo",
    buttonText: "Select",
    isRecommended: false
  },
  {
    title: "Premium Plan",
    features: ["Unlimited Bandwitch", "Encrypted Connection", "Yes Traffic Logs", "Works on All Devices", "Connect Anyware", "Get New Features"],
    price: "$12 / mo",
    buttonText: "Select",
    isRecommended: true 
  }
];

const network_content = {
  title: "Huge Global Network of Fast VPN",
  desc: "See LaslesVPN everywhere to make it easier for you when you move locations."
};

const partner_logos = [
  { id: 1, img: netflix, name: "Netflix" },
  { id: 2, img: reddit, name: "Reddit" },
  { id: 3, img: amazon, name: "Amazon" },
  { id: 4, img: discord, name: "Discord" },
  { id: 5, img: spotify, name: "Spotify" },
];

const testimonials_data = [
  {
    id: 1,
    name: "Viezh Robert",
    img: user1, // Rasm qo'shildi
    location: "Warsaw, Poland",
    rating: 4.5,
    comment: "“Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best”."
  },
  {
    id: 2,
    name: "Yessica Christy",
    img: user2, // Rasm qo'shildi
    location: "Shanxi, China",
    rating: 4.5,
    comment: "“I like it because I like to travel far and still can connect with high speed.”"
  },
  {
    id: 3,
    name: "Kim Young Jou",
    img: user3, // Rasm qo'shildi
    location: "Seoul, South Korea",
    rating: 4.5,
    comment: "“This is very unusual for my business that currently requires a virtual private network that has high security.”"
  }
];

const subscribe_data = {
  title: "Subscribe Now for Get Special Features!",
  desc: "Let's subscribe with us and find the fun.",
  btnText: "Subscribe Now"
};

const footer_menu = [
  {
    title: "Product",
    links: ["Download", "Pricing", "Locations", "Server", "Countries", "Blog"]
  },
  {
    title: "Engage",
    links: ["LaslesVPN ?", "FAQ", "Tutorials", "About Us", "Privacy Policy", "Terms of Service"]
  },
  {
    title: "Earn Money",
    links: ["Affiliate", "Become Partner"]
  }
];

const App = () => {
  return (
    <div className="overflow-x-hidden font-sans text-[#4F5665]">
      <Header logo={logo} navLink={nav_menu} nav_btns={btns} />
      
      <Hero content={hero_content} image={heroImg} />

      {/* Statistika bo'limi */}
      <Stats items={stats_data} />

      {/* Xususiyatlar bo'limi */}
      <Features 
        image={featuresImg} 
        title="We Provide Many Features You Can Use" 
        desc="You can explore the features that we provide with fun and have their own functions each feature."
        list={features_list}
      />

      {/* Tarif rejalari */}
      <Pricing plans={pricing_plans} />

      {/* Global tarmoq va Hamkorlar */}
      <GlobalNetwork 
        content={network_content} 
        map={mapImg} 
        logos={partner_logos} 
      />

      {/* Mijozlar fikri */}
      <Testimonials items={testimonials_data} />

      {/* Obuna bo'lish */}
      <Subscribe data={subscribe_data} />

      {/* Footer */}
      <Footer logo={logo} menu={footer_menu} />
    </div>
  );
};

export default App;