import HeroSection from '@/components/hero-section';
import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    // Set page title and meta description
    document.title = "Born To Win Records - We Are Born To Shake The World With Sound";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Born To Win Records - A wave from Ghana, shaping global music through raw, fresh energy. Discover our talented artists and latest releases.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Born To Win Records - A wave from Ghana, shaping global music through raw, fresh energy. Discover our talented artists and latest releases.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
  }, []);

  return <HeroSection />;
};

export default Home;