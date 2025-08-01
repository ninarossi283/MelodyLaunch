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

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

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
    <>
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
        
        .hero-loaded .fade-in-1 { animation: fadeInUp 1s ease-out 0.3s both; }
        .hero-loaded .fade-in-2 { animation: fadeInUp 1s ease-out 0.6s both; }
        .hero-loaded .fade-in-3 { animation: fadeInUp 1s ease-out 0.9s both; }
        .hero-loaded .fade-in-4 { animation: fadeInUp 1s ease-out 1.2s both; }
        
        .studio-bg {
          background-image: url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAEAAQADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDh');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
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
      
      <section className={`relative min-h-screen flex items-center justify-center overflow-hidden studio-bg ${isLoaded ? 'hero-loaded' : ''}`}>
        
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

        {/* Main Hero Content */}
        <div className="relative z-10 text-center max-w-6xl mx-auto px-8">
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
                  alt="BTW Records Logo"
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
              <span className="text-cyan-400 font-semibold">ScottyOne's</span> studio-mastered single — engineered for perfection.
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
                <p className="text-sm text-cyan-400 font-orbitron font-medium">LIVE STUDIO MONITORING</p>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <p className="text-xs text-gray-400 font-light">Professional Audio Visualization System</p>
            </div>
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
    </>
  );
}