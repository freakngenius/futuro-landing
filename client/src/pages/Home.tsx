import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-background font-['Space_Grotesk'] flex flex-col items-center justify-center">
      {/* Background Image with Blur */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-90 blur-md scale-105 transition-transform duration-[20s] ease-in-out"
        style={{ 
          backgroundImage: "url('/background.png')",
          transform: mounted ? "scale(1.1)" : "scale(1.05)"
        }}
      />
      
      {/* Overlay for better text contrast if needed, though design is light-on-light */}
      <div className="absolute inset-0 z-10 bg-white/30 backdrop-blur-[2px]" />

      {/* Main Content */}
      <main className="relative z-20 flex flex-col items-center justify-center p-4 text-center">
        {/* Logo Container */}
        <div 
          className={`transition-all duration-1000 ease-out transform ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <img 
            src="/logo.png" 
            alt="Futuro Logo" 
            className="w-64 md:w-80 lg:w-96 h-auto object-contain drop-shadow-lg"
          />
        </div>

        {/* Coming Soon Text - Removed as it is part of the logo image */}
      </main>

      {/* Footer / Copyright (Optional, keeping it minimal as per design) */}
      <footer className="absolute bottom-8 z-20 text-muted-foreground text-sm opacity-50">
        &copy; {new Date().getFullYear()} Futuro. All rights reserved.
      </footer>
    </div>
  );
}
