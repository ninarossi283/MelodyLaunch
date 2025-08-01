import { useState, useEffect } from 'react';
import logoPath from "@assets/18c83e27-3506-4c3f-a57b-4123e2682608_1754034087461.png";

// Professional Music Visualizer Component
const MusicVisualizer = () => {
  const [heights, setHeights] = useState(Array(12).fill(0));
  
  useEffect(() => {
    const interval = setInterval(() => {
      setHeights(prev => prev.map(() => Math.random() * 60 + 20));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-end justify-center space-x-1 h-20">
      {heights.map((height, i) => (
        <div
          key={i}
          className="w-2 bg-gradient-to-t from-cyan-400 to-blue-400 rounded-sm transition-all duration-150 ease-out shadow-lg"
          style={{ height: `${height}px` }}
        />
      ))}
    </div>
  );
};

// Countdown Timer Component
interface CountdownTimerProps {
  targetDate: Date;
}

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex justify-center items-center space-x-6 mb-4">
      <div className="text-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          {timeLeft.days.toString().padStart(2, '0')}
        </div>
        <div className="text-xs text-gray-400 uppercase tracking-wide">Days</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          {timeLeft.hours.toString().padStart(2, '0')}
        </div>
        <div className="text-xs text-gray-400 uppercase tracking-wide">Hours</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          {timeLeft.minutes.toString().padStart(2, '0')}
        </div>
        <div className="text-xs text-gray-400 uppercase tracking-wide">Minutes</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          {timeLeft.seconds.toString().padStart(2, '0')}
        </div>
        <div className="text-xs text-gray-400 uppercase tracking-wide">Seconds</div>
      </div>
    </div>
  );
};

// Professional Navbar Component
const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg relative overflow-hidden">
              <img
                src={logoPath}
                alt="Born to Win Records Logo"
                className="w-10 h-10 rounded-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-orbitron font-bold text-xl text-white">BORN TO WIN</span>
              <div className="text-xs text-cyan-400 font-orbitron">RECORDS</div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">Home</a>
            <a href="#artists" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">Artists</a>
            <a href="#releases" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">Releases</a>
            <a href="#studio" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">Studio</a>
            <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">Contact</a>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center space-x-3">
            <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-cyan-400/20 transition-all duration-300 border border-cyan-400/30">
              <svg className="w-4 h-4 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.40z"/>
              </svg>
            </a>
            <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-red-400/20 transition-all duration-300 border border-red-400/30">
              <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a href="#" className="w-10 h-10 glass-card rounded-lg flex items-center justify-center hover:bg-purple-400/20 transition-all duration-300 border border-purple-400/30">
              <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.175 1.219-5.175s-.31-.623-.31-1.544c0-1.446.839-2.525 1.883-2.525.888 0 1.317.667 1.317 1.466 0 .893-.568 2.229-.861 3.467-.245 1.04.522 1.887 1.55 1.887 1.862 0 3.293-1.964 3.293-4.799 0-2.51-1.804-4.263-4.384-4.263-2.986 0-4.737 2.236-4.737 4.546 0 .901.347 1.863.78 2.388.085.103.097.194.072.299-.079.33-.254 1.037-.289 1.183-.046.188-.151.228-.35.137-1.299-.604-2.111-2.5-2.111-4.028 0-3.303 2.4-6.337 6.923-6.337 3.636 0 6.466 2.592 6.466 6.056 0 3.612-2.279 6.517-5.441 6.517-1.062 0-2.065-.552-2.407-1.208 0 0-.527 2.008-.655 2.499-.237.914-.878 2.058-1.307 2.755C9.014 23.596 10.479 24 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
              </svg>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="w-10 h-10 glass-card rounded-lg flex items-center justify-center border border-cyan-400/30">
              <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const releaseDate = new Date('2025-03-15T00:00:00'); // Set release date for March 15, 2025

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToArtists = () => {
    const element = document.getElementById('artists');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Professional Navbar */}
      <Navbar />
      
      <section className={`relative min-h-screen flex items-center justify-center overflow-hidden studio-bg pt-20 ${isLoaded ? 'hero-loaded' : ''}`}>
        
        {/* CSS Styles */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Orbitron:wght@400;500;600;700;800;900&display=swap');
          
          @keyframes subtleFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
          }
          
          @keyframes fadeInUp {
            0% { 
              opacity: 0; 
              transform: translateY(50px); 
            }
            100% { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          
          @keyframes neonGlow {
            0%, 100% { 
              box-shadow: 0 0 20px rgba(6, 182, 212, 0.4), 0 0 40px rgba(6, 182, 212, 0.2);
            }
            50% { 
              box-shadow: 0 0 30px rgba(6, 182, 212, 0.6), 0 0 60px rgba(6, 182, 212, 0.3);
            }
          }
          
          @keyframes pulseRing {
            0% {
              transform: scale(0.8);
              opacity: 1;
            }
            100% {
              transform: scale(2.5);
              opacity: 0;
            }
          }
          
          @keyframes announceGlow {
            0%, 100% { 
              box-shadow: 0 0 30px rgba(239, 68, 68, 0.5), 0 0 60px rgba(239, 68, 68, 0.2);
            }
            50% { 
              box-shadow: 0 0 40px rgba(239, 68, 68, 0.8), 0 0 80px rgba(239, 68, 68, 0.4);
            }
          }
          
          .hero-loaded .fade-in-1 { animation: fadeInUp 1s ease-out 0.3s both; }
          .hero-loaded .fade-in-2 { animation: fadeInUp 1s ease-out 0.6s both; }
          .hero-loaded .fade-in-3 { animation: fadeInUp 1s ease-out 0.9s both; }
          .hero-loaded .fade-in-4 { animation: fadeInUp 1s ease-out 1.2s both; }
          
          .studio-bg {
            background: linear-gradient(135deg, #0d1829 0%, #1e293b 25%, #0f172a 50%, #1e1b4b 75%, #0d1829 100%);
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
          }
          
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          .glass-overlay {
            background: rgba(13, 23, 45, 0.85);
            backdrop-filter: blur(8px);
          }
          
          .glass-nav {
            background: rgba(13, 23, 45, 0.9);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(6, 182, 212, 0.2);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          }
          
          .glass-card {
            background: rgba(13, 23, 45, 0.7);
            backdrop-filter: blur(15px);
            border: 1px solid rgba(6, 182, 212, 0.3);
          }
          
          .announcement-box {
            background: rgba(15, 23, 42, 0.9);
            backdrop-filter: blur(20px);
            border: 2px solid rgba(239, 68, 68, 0.5);
            animation: announceGlow 3s ease-in-out infinite;
          }
          
          .neon-glow {
            animation: neonGlow 3s ease-in-out infinite;
          }
          
          .subtle-float {
            animation: subtleFloat 6s ease-in-out infinite;
          }
          
          .pulse-ring {
            animation: pulseRing 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
          }
          
          .studio-lights {
            background: radial-gradient(circle at 30% 30%, rgba(6, 182, 212, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at 70% 70%, rgba(168, 85, 247, 0.2) 0%, transparent 50%),
                        radial-gradient(circle at 20% 80%, rgba(239, 68, 68, 0.2) 0%, transparent 50%);
          }
        `}</style>
        
        {/* Studio Overlay */}
        <div className="absolute inset-0 glass-overlay"></div>
        <div className="absolute inset-0 studio-lights"></div>
        
        {/* Floating Studio Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Vinyl Records floating */}
          <div 
            className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-gray-800 to-black opacity-40 subtle-float border-2 border-cyan-400"
            style={{ top: '15%', left: '10%', animationDelay: '0s' }}
          >
            <div className="absolute inset-4 rounded-full bg-gray-900 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-cyan-400"></div>
            </div>
          </div>
          
          <div 
            className="absolute w-28 h-28 rounded-full bg-gradient-to-br from-purple-800 to-purple-900 opacity-30 subtle-float border-2 border-purple-400"
            style={{ top: '60%', right: '15%', animationDelay: '2s' }}
          >
            <div className="absolute inset-3 rounded-full bg-purple-900 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-purple-400"></div>
            </div>
          </div>
          
          {/* Audio Waveform Lines */}
          <div className="absolute top-1/4 left-1/4 w-64 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 subtle-float"></div>
          <div className="absolute top-3/4 right-1/4 w-48 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-40 subtle-float" style={{animationDelay: '1s'}}></div>
          
          {/* Glowing Orbs */}
          <div className="absolute top-20 right-20 w-6 h-6 bg-cyan-400 rounded-full blur-sm opacity-70 pulse-ring"></div>
          <div className="absolute bottom-32 left-32 w-8 h-8 bg-purple-400 rounded-full blur-sm opacity-50 pulse-ring" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-red-400 rounded-full blur-sm opacity-60 pulse-ring" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 text-center max-w-6xl mx-auto px-8">
          
          {/* Release Announcement Box - Featured prominently */}
          <div className="mb-12 fade-in-1">
            <div className="announcement-box rounded-2xl p-8 max-w-3xl mx-auto relative overflow-hidden">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-red-600/20 to-red-500/10 blur-xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                  <span className="text-red-400 font-orbitron font-bold text-lg tracking-wider">🚨 MAJOR RELEASE ALERT 🚨</span>
                  <div className="w-3 h-3 bg-red-500 rounded-full ml-3 animate-pulse"></div>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 font-orbitron">ScottyOne - "Electric Dreams"</h3>
                <p className="text-gray-300 text-lg mb-6">The most anticipated studio-mastered single of 2025 is dropping soon!</p>
                
                {/* Countdown Timer */}
                <CountdownTimer targetDate={releaseDate} />
                
                <div className="text-sm text-gray-400 font-orbitron mb-4">Release Date: March 15, 2025</div>
                
                <button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-semibold px-8 py-3 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 font-orbitron">
                  PRE-ORDER NOW
                </button>
              </div>
            </div>
          </div>

          {/* Professional Studio Logo */}
          <div className="mb-12 fade-in-1">
            <div className="inline-block mb-8 relative">
              {/* Logo Glow Container */}
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-2xl neon-glow relative overflow-hidden">
                {/* Background Blur Glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 blur-xl opacity-50"></div>

                {/* Logo Image */}
                <img
                  src={logoPath}
                  alt="Born to Win Records Logo"
                  className="relative z-10 w-32 h-32 rounded-full object-cover"
                />
              </div>

              {/* Pulse Rings */}
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400 pulse-ring"></div>
              <div className="absolute inset-0 rounded-full border-2 border-purple-400 pulse-ring" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>

          {/* Main Headline with Studio Aesthetic */}
          <div className="mb-8 fade-in-2">
            <h1 className="font-black text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight">
              <span className="text-white font-orbitron drop-shadow-2xl">BORN TO WIN</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent font-orbitron">RECORDS</span>
            </h1>
          </div>

          {/* Studio-Inspired Tagline */}
          <div className="mb-12 fade-in-3">
            <p className="text-xl md:text-2xl text-gray-200 mb-4 font-light max-w-4xl mx-auto leading-relaxed">
              Where innovation meets sound engineering. Crafting the future of music with precision and passion.
            </p>
            <p className="text-lg text-cyan-300 max-w-3xl mx-auto font-orbitron">
              <span className="text-cyan-400 font-semibold">Premium studio-mastered tracks</span> — engineered for perfection.
            </p>
          </div>

          {/* Studio Control Buttons */}
          <div className="mb-12 fade-in-4">
            <button
              onClick={scrollToArtists}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-12 py-4 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 mr-6 font-orbitron neon-glow"
            >
              ENTER THE STUDIO
            </button>
            <button className="glass-card border-2 border-cyan-400/50 hover:border-cyan-400 text-cyan-400 hover:text-white hover:bg-cyan-400/10 font-semibold px-12 py-4 rounded-full transition-all duration-300 font-orbitron">
              LATEST TRACKS
            </button>
          </div>

          {/* Enhanced Studio Visualizer */}
          <div className="fade-in-4">
            <div className="glass-card rounded-2xl p-8 max-w-md mx-auto border border-cyan-400/30">
              <div className="flex justify-center mb-4">
                <MusicVisualizer />
              </div>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-cyan-400 font-orbitron tracking-wide">LIVE STUDIO MONITOR</span>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <p className="text-xs text-gray-400 text-center">Real-time audio visualization</p>
            </div>
          </div>
        </div>

        {/* Social Media - Neon Style */}
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-20 fade-in-4">
          <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover:bg-cyan-400/20 transition-all duration-300 hover:scale-105 cursor-pointer border border-cyan-400/30">
            <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.40z"/>
            </svg>
          </div>
          <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover:bg-red-400/20 transition-all duration-300 hover:scale-105 cursor-pointer border border-red-400/30">
            <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </div>
          <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover:bg-purple-400/20 transition-all duration-300 hover:scale-105 cursor-pointer border border-purple-400/30">
            <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.175 1.219-5.175s-.31-.623-.31-1.544c0-1.446.839-2.525 1.883-2.525.888 0 1.317.667 1.317 1.466 0 .893-.568 2.229-.861 3.467-.245 1.04.522 1.887 1.55 1.887 1.862 0 3.293-1.964 3.293-4.799 0-2.51-1.804-4.263-4.384-4.263-2.986 0-4.737 2.236-4.737 4.546 0 .901.347 1.863.78 2.388.085.103.097.194.072.299-.079.33-.254 1.037-.289 1.183-.046.188-.151.228-.35.137-1.299-.604-2.111-2.5-2.111-4.028 0-3.303 2.4-6.337 6.923-6.337 3.636 0 6.466 2.592 6.466 6.056 0 3.612-2.279 6.517-5.441 6.517-1.062 0-2.065-.552-2.407-1.208 0 0-.527 2.008-.655 2.499-.237.914-.878 2.058-1.307 2.755C9.014 23.596 10.479 24 12.017 24c6.624 0 11.990-5.367 11.990-11.987C24.007 5.367 18.641.001 12.017.001z"/>
            </svg>
          </div>
        </div>

        {/* Studio-Style Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-4">
          <div className="flex flex-col items-center space-y-2 animate-bounce">
            <span className="text-xs text-cyan-400 font-orbitron font-light">SCROLL TO EXPLORE</span>
            <div className="w-6 h-6 border-2 border-cyan-400 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Artists Section */}
      <section id="artists" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white font-orbitron mb-4">OUR ARTISTS</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">Discover the incredible talent behind Born to Win Records</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-card rounded-xl p-6 text-center border border-cyan-400/20">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold text-xl">S1</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">ScottyOne</h3>
              <p className="text-gray-400">Electronic / Synthwave</p>
            </div>
            
            <div className="glass-card rounded-xl p-6 text-center border border-purple-400/20">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A2</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Coming Soon</h3>
              <p className="text-gray-400">New Artist Signing</p>
            </div>
            
            <div className="glass-card rounded-xl p-6 text-center border border-red-400/20">
              <div className="w-20 h-20 bg-gradient-to-br from-red-400 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Coming Soon</h3>
              <p className="text-gray-400">New Artist Signing</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}