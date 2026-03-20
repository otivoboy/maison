"use client";

import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";

export default function LoginSignupForm() {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const sliderTrack = document.getElementById('slider-track');
    const sliderKnob = document.getElementById('slider-knob');

    if (sliderTrack && sliderKnob) {
      if (isFlipped) {
        sliderTrack.classList.add('flipped');
        sliderKnob.classList.add('flipped');
      } else {
        sliderTrack.classList.remove('flipped');
        sliderKnob.classList.remove('flipped');
      }
    }
  }, [isFlipped]);
  
  return (
    <div className="w-full max-w-sm mx-auto font-sans">
      <input 
        id="flip-toggle" 
        className="toggle opacity-0 w-0 h-0 absolute" 
        type="checkbox" 
        checked={isFlipped}
        onChange={() => setIsFlipped(!isFlipped)}
      />

      <div className="switch-container flex items-center justify-center relative w-full h-8 mb-8">
        <label htmlFor="flip-toggle" className="switch-label">
          <span className="card-side"></span>
          <div 
            id="slider-track" 
            className="relative w-[50px] h-5 border-2 border-black rounded-md shadow-[4px_4px_#323232] bg-white cursor-pointer transition-colors duration-300"
            data-label-for="flip-toggle"
          >
            <div id="slider-knob" className="absolute w-5 h-5 border-2 border-black rounded-md -left-0.5 -bottom-0.5 bg-white shadow-none transition-transform duration-300"></div>
          </div>
        </label>
      </div>
      
      <div className="flip-card w-full">
        <div className={cn("flip-card__inner", isFlipped && "rotate-y-180")}>
          
          {/* Log In (Front Face) */}
          <div className="flip-card__front bg-[#f5f5f5] border-2 border-black shadow-[6px_6px_#323232] rounded-xl p-8 flex flex-col items-center gap-6">
            <h2 className="text-3xl font-extrabold text-black mb-4">Welcome Back</h2>
            <form className="flex flex-col items-center gap-4 w-full">
              <input type="email" placeholder="Email Address" name="email" className="w-full h-10 border-2 border-black bg-white shadow-[3px_3px_#323232] rounded-lg font-semibold text-black p-3 outline-none focus:border-[#2d8cf0] transition-all duration-150" required />
              <input type="password" placeholder="Password" name="password" className="w-full h-10 border-2 border-black bg-white shadow-[3px_3px_#323232] rounded-lg font-semibold text-black p-3 outline-none focus:border-[#2d8cf0] transition-all duration-150" required />
              <button type="submit" className="w-2/3 mt-4 h-11 border-2 border-black bg-white shadow-[4px_4px_#323232] rounded-lg font-extrabold text-black cursor-pointer transition-all duration-200 hover:bg-gray-100 active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
                Log In
              </button>
            </form>
          </div>
          
          {/* Sign Up (Back Face) */}
          <div className="flip-card__back bg-[#f5f5f5] border-2 border-black shadow-[6px_6px_#323232] rounded-xl p-8 flex flex-col items-center gap-6">
            <h2 className="text-3xl font-extrabold text-black mb-4">Join Us</h2>
            <form className="flex flex-col items-center gap-4 w-full">
              <input type="text" placeholder="Full Name" className="w-full h-10 border-2 border-black bg-white shadow-[3px_3px_#323232] rounded-lg font-semibold text-black p-3 outline-none focus:border-[#2d8cf0] transition-all duration-150" required />
              <input type="email" placeholder="Email" name="email" className="w-full h-10 border-2 border-black bg-white shadow-[3px_3px_#323232] rounded-lg font-semibold text-black p-3 outline-none focus:border-[#2d8cf0] transition-all duration-150" required />
              <input type="password" placeholder="Password" name="password" className="w-full h-10 border-2 border-black bg-white shadow-[3px_3px_#323232] rounded-lg font-semibold text-black p-3 outline-none focus:border-[#2d8cf0] transition-all duration-150" required />
              <button type="submit" className="w-2/3 mt-4 h-11 border-2 border-black bg-white shadow-[4px_4px_#323232] rounded-lg font-extrabold text-black cursor-pointer transition-all duration-200 hover:bg-gray-100 active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
                Sign Up
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}