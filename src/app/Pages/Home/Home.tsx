import React from 'react';
import miFoto from "../../../assets/foto.jpeg"; 

interface HomeProps {
  navigation?: React.ReactNode;
}

export default function Home({ navigation }: HomeProps) {
  return (
    <section className="relative w-full min-h-screen text-white flex flex-col items-center bg-[#030018]">
      
      {/* 1. TÍTULO GRANDE */}
      <div className="w-full pt-20 pb-10 flex justify-center">
        <h1 className="text-[60px] md:text-[120px] font-light tracking-[0.2em] uppercase opacity-90">
          UX/DEV
        </h1>
      </div>

      {/* 2. NAVEGACIÓN */}
      <div className="mb-16 z-50">
        {navigation}
      </div>

      <div className="w-full max-w-6xl mx-auto px-8">
        {/* SECCIÓN: FOTO + TEXTO */}
        <div className="pb-20 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 aspect-[4/3] bg-white/5 backdrop-blur-xl rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
            <img src={miFoto} alt="Isabella Salazar" className="w-full h-full object-cover" />
          </div>

          <div className="w-full md:w-1/2">
            <h2 className="text-[70px] font-bold mb-6 leading-none">Hello!</h2>
            <div className="space-y-8 text-[1.1rem] leading-relaxed text-gray-200">
              <p className="font-light">
                "I am an <span className="text-white font-bold">Interactive Media and Industrial Designer</span> specializing in <span className="text-white font-bold">UX Design and Frontend Development.</span>"
              </p>
              <p className="font-light">
                My process is rooted in <span className="text-white font-bold">user research and human-centered methodologies</span>. I specialize in developing high-impact web and mobile applications.
              </p>
            </div>
          </div>
        </div>

        {/* SECCIÓN: VIDEO YOUTUBE */}
        <div className="pb-32">
          <div className="w-full aspect-video rounded-[40px] overflow-hidden shadow-2xl border border-white/10 bg-black/20">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/XSzpdriPed8?autoplay=1&mute=1&loop=1&playlist=XSzpdriPed8"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}