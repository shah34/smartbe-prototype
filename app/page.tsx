import React, { useState, useEffect } from 'react';
import { Shield, Zap, MapPin, Navigation, Car, CheckCircle2, Loader2 } from 'lucide-react';

export default function CustomerBookingApp({ onJobCreated }) {
  const [step, setStep] = useState(1); // 1: Select, 2: Confirm, 3: Matching, 4: Assigned
  const [loading, setLoading] = useState(false);

  // Simulated state transition for boardroom presentation
  const triggerBooking = () => {
    setStep(3);
    // Simulate real-time backend matching engine response after 3 seconds
    setTimeout(() => {
      setStep(4);
      if (onJobCreated) {
        // Pings the Admin/BHero dashboards with live mock transaction metrics
        onJobCreated({
          id: "SB-9942",
          service: "SOS Battery Rescue",
          basePrice: 300.00,
          location: "Bukit Indah, Ampang",
          bHeroName: "Khairul Amri (BHero #042)",
          evMotor: "SmartBe EV-X1"
        });
      }
    }, 3000);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900 p-4 font-sans text-slate-100">
      {/* Smartphone Mockup Container */}
      <div className="w-full max-w-md h-[844px] bg-slate-950 rounded-[40px] shadow-2xl border-8 border-slate-800 relative overflow-hidden flex flex-col">
        
        {/* Status Bar / Notch */}
        <div className="w-full h-7 bg-slate-950 flex justify-between items-center px-6 text-xs text-slate-400 z-30">
          <span>9:41</span>
          <div className="w-32 h-4 bg-slate-900 rounded-b-xl absolute left-1/2 transform -translate-x-1/2 top-0" />
          <div className="flex gap-1.5 items-center">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" /> 5G
          </div>
        </div>

        {/* Dynamic Screen Content */}
        <div className="flex-1 overflow-y-auto pb-6 relative flex flex-col">
          
          {/* Map Section (Fixed Top Background for context) */}
          <div className="h-72 bg-slate-800 relative w-full flex items-center justify-center overflow-hidden border-b border-slate-800">
            {/* Mock Vector Grid Map Map */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
            
            {/* Pulsing Location Dot for Ampang Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
              <span className="absolute inline-flex h-12 w-12 rounded-full bg-sky-500 opacity-20 animate-ping" />
              <div className="bg-sky-500 p-2.5 rounded-full shadow-lg border-2 border-slate-950 relative z-20">
                <Navigation className="w-5 h-5 text-slate-950 fill-slate-950 rotate-45" />
              </div>
              <span className="mt-2 bg-slate-900/90 text-sky-400 font-semibold px-2.5 py-0.5 rounded-full text-[10px] tracking-wide uppercase border border-sky-500/30 shadow-md">
                Bukit Indah, Ampang
              </span>
            </div>
          </div>

          {/* Core Interactive Bottom Sheet */}
          <div className="flex-1 bg-gradient-to-t from-slate-950 via-slate-950 to-slate-900/95 -mt-6 rounded-t-3xl relative z-20 px-5 pt-5 shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.5)] flex flex-col">
            
            {/* Header / Branding */}
            <div className="flex justify-between items-center mb-5">
              <div>
                <span className="text-[11px] font-bold text-sky-400 tracking-wider uppercase">SmartBe Mobility Eco-System</span>
                <h1 className="text-xl font-black text-white flex items-center gap-1.5 mt-0.5">
                  <Zap className="w-5 h-5 text-amber-400 fill-amber-400" /> Rescue Now
                </h1>
              </div>
              <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <Car className="w-4 h-4 text-sky-400" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-medium leading-none">Vehicle Vault</p>
                  <p className="text-xs font-bold text-slate-200 mt-0.5">VEE 2026</p>
                </div>
              </div>
            </div>

            {/* Render Steps */}
            {step === 1 && (
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">Available On-Demand Fleet Services</label>
                  <div className="bg-slate-900/50 border-2 border-sky-500 rounded-2xl p-4 shadow-xl transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-sky-500 text-slate-950 text-[9px] font-extrabold uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                      EV Fleet Nearest
                    </div>
                    <div className="flex items-start gap-3.5">
                      <div className="bg-sky-500/10 p-3 rounded-xl border border-sky-500/20 text-sky-400 mt-1">
                        <Zap className="w-6 h-6 fill-sky-400/20" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-base">SOS Battery Rescue</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Premium replacement delivered via 100% Zero-Emission EV Motorcycle.</p>
                        <div className="flex items-center gap-4 mt-3">
                          <span className="text-lg font-black text-white">RM 300.00</span>
                          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                            ETA: &lt; 30 mins
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm py-4 rounded-xl shadow-lg shadow-sky-500/20 transition-all uppercase tracking-wider mt-6"
                >
                  Request Assistance
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-rose-400" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Current Breakdowns Location</p>
                      <p className="text-sm font-semibold text-slate-200">Jalan Bukit Indah, Ampang Jaya</p>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Invoice Breakdown</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-slate-400">
                        <span>Car Battery (OEM Spec)</span>
                        <span>RM 300.00</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>On-site Professional Installation</span>
                        <span className="text-emerald-400 font-medium">FREE (Promo)</span>
                      </div>
                      <hr className="border-slate-800 my-2" />
                      <div className="flex justify-between font-black text-base text-white">
                        <span>Total Due</span>
                        <span className="text-sky-400">RM 300.00</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-slate-400 px-1 bg-slate-900/30 p-2.5 rounded-lg border border-slate-900">
                    <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Fixed digital pricing engine prevents aftermarket manipulation or unexpected mechanical upsells.</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button 
                    onClick={() => setStep(1)}
                    className="w-1/3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 font-bold text-sm py-4 rounded-xl transition-all uppercase tracking-wider"
                  >
                    Back
                  </button>
                  <button 
                    onClick={triggerBooking}
                    className="w-2/3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm py-4 rounded-xl shadow-lg shadow-emerald-500/10 transition-all uppercase tracking-wider"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <div className="relative mb-6">
                  <Loader2 className="w-16 h-16 text-sky-400 animate-spin" />
                  <Zap className="w-6 h-6 text-amber-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                </div>
                <h3 className="text-lg font-bold text-white">Deploying SmartBe Ecosystem</h3>
                <p className="text-xs text-slate-400 max-w-xs mt-2 px-4">
                  Our geospatial matching protocol is finding the nearest active certified TVET BHero on a charged EV motorcycle...
                </p>
                <div className="mt-6 inline-flex gap-1.5 items-center bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-sky-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                  Pinging Ampang Micro-Hub Fleet
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="text-center py-4">
                  <div className="inline-flex p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full mb-3.5 shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-black text-white">BHero Dispatched!</h3>
                  <p className="text-xs text-slate-400 mt-1">Your emergency mechanical support is currently en route.</p>
                </div>

                {/* Driver Assignment Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3.5 shadow-xl">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wider">Assigned Responder</span>
                      <h4 className="font-bold text-white text-base mt-0.5">Khairul Amri</h4>
                      <p className="text-xs text-slate-400">Certified TVET Mechanical Specialist</p>
                    </div>
                    <div className="w-12 h-12 bg-slate-800 rounded-full border border-slate-700 flex items-center justify-center font-black text-slate-300 text-sm shadow-md">
                      KA
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-800/80 pt-3 flex justify-between items-center text-xs">
                    <div>
                      <p className="text-slate-400 font-medium">Green Transit Vehicle</p>
                      <p className="text-slate-200 font-bold mt-0.5">SmartBe EV-X1 Motorcycle</p>
                    </div>
                    <div className="bg-emerald-500/10 text-emerald-400 font-bold px-3 py-1 rounded-md border border-emerald-500/20 text-center">
                      <p className="text-[9px] text-emerald-400/70 font-medium leading-none uppercase">Est. Arrival</p>
                      <p className="text-xs mt-0.5">14 Mins</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setStep(1)}
                  className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 font-bold text-xs py-3 rounded-xl transition-all uppercase tracking-wider mt-4"
                >
                  Reset Prototype View
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}