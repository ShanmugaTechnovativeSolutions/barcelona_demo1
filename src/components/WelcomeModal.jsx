import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
// Import both banner images
import kickoffImg from "../assets/club/image.png"; 
import grandOpeningImg from "../assets/club/image3.png";
// Ensure your logo assets are imported here
import logo from "../assets/logo/logoremove.png";
import logoname from "../assets/logo/logonameremove.png";

const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [step, setStep] = useState(1); // 1 for Kickoff, 2 for Grand Opening

  useEffect(() => {
    // Show modal after 1 second
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleAction = () => {
    if (step === 1) {
      // Transition animation
      setIsClosing(true);
      setTimeout(() => {
        setStep(2);
        setIsClosing(false);
      }, 300);
    } else {
      // Final Close
      setIsClosing(true);
      setTimeout(() => {
        setIsOpen(false);
      }, 300);
    }
  };

  if (!isOpen) return null;

  // Custom inline styles for the clean crisp primary text border
  const textBorderStroke = {
    WebkitTextStroke: "2px #ee3533",
    textStroke: "2px #ee3533"
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 backdrop-blur-md z-[100] transition-opacity duration-300 bg-primary/10 ${
          isClosing ? "opacity-0" : "opacity-100"
        }`}
        onClick={handleAction}
      ></div>

      {/* Modal Container */}
      <div
        className={`fixed inset-0 z-[101] flex items-center justify-center p-4 transition-all duration-300 ${
          isClosing ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="relative max-w-lg w-full bg-dark rounded-2xl overflow-hidden border border-primary/50 shadow-2xl shadow-primary/20">
          
          {/* Close Button - triggers next step or closes */}
          <button
            onClick={handleAction}
            className="absolute top-4 right-4 z-20 p-1.5 bg-black/60 backdrop-blur-sm rounded-full hover:bg-primary/30 text-white/60 hover:text-white transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative">
            <div className="relative h-[420px] overflow-hidden">
              {/* Dynamic Image based on step */}
              <img
                src={step === 1 ? kickoffImg : grandOpeningImg}
                alt="Stadium"
                className="w-full h-full object-cover scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/25 to-black/5"></div>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
                
                {/* Logo Section with Solid Black Background Badge */}
                <div className="flex items-center justify-center gap-3 mb-6 bg-gray-900 px-5 py-2.5 rounded-xl border border-white/5 shadow-lg">
                  <img
                    src={logo}
                    alt="Barcelona Logo"
                    className="h-8 w-auto object-contain"
                  />
                  <img
                    src={logoname}
                    alt="Barcelona"
                    className="h-12 w-auto object-contain rounded-xl"
                  />
                </div>

                {/* Banner 1: Kickoff */}
                {step === 1 && (
                  <div className="space-y-2 mb-6 animate-in fade-in zoom-in duration-500">
                    <h1 
                      style={textBorderStroke}
                      className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)]"
                    >
                      OPENING SOON
                    </h1>
                    <p className="text-xl md:text-2xl font-bold text-white tracking-widest uppercase">
                      26th June
                    </p>
                  </div>
                )}

                {/* Banner 2: Grand Opening */}
                {step === 2 && (
                  <div className="space-y-2 mb-6 animate-in fade-in zoom-in duration-500">
                    <h1 
                      style={textBorderStroke}
                      className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)]"
                    >
                      GRAND OPENING
                    </h1>
                    <p className="text-xl md:text-2xl font-bold text-white tracking-widest uppercase">
                      JULY 4
                    </p>
                  </div>
                )}

                <button
                  onClick={handleAction}
                  className="w-full max-w-xs py-4 bg-primary hover:bg-primary-dark text-white text-xs tracking-[0.2em] uppercase font-black transition-all duration-300 rounded-xl shadow-lg shadow-primary/20 transform hover:-translate-y-0.5"
                >
                  {step === 1 ? "Next Preview" : "Enter Club"}
                </button>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WelcomeModal;