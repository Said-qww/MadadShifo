import React from 'react';
import shifokor from '../assets/shifokor.jpg';
import shifo from '../assets/shifo.jpg';

const Tariffs = () => {
  return (
    <div className="pt-10 pb-10 bg-slate-50 min-h-screen px-4 md:px-8 lg:px-12">
      <div className="flex flex-col md:flex-row justify-between max-w-7xl mx-auto rounded-2xl bg-gradient-to-r from-[#b4101b] via-[#B81420] to-[#9E111B] overflow-hidden shadow-lg mb-10">
  <div className="self-center p-6 md:p-10 lg:p-16 text-center md:text-left">
    <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Xizmatlar</h1>
    <p className="text-red-100 text-lg sm:text-xl md:text-2xl">Sizning sog'lig'ingiz uchun eng yaxshi yechimlar</p>
  </div>
  <img 
    className="h-48 sm:h-64 md:h-80 lg:h-96 w-full md:w-1/2 lg:w-auto object-cover" 
    src={shifokor} 
    alt="Shifokor" 
  />
</div>



     <div className="flex flex-col max-w-7xl mx-auto px-2 mb-8">
  <h1 className="font-bold text-3xl md:text-5xl text-red-950 text-center md:text-left">Asosiy yo'nalishlar</h1>
  <p className="text-gray-500 pt-4 text-base sm:text-lg md:text-2xl max-w-4xl text-center md:text-left">
    Biz turli sohalarda sifatli tibbiy xizmatlar ko'rsatamiz. Har bir yo'nalishda tajribali mutaxassislar va zamonaviy uskunalar mavjud.
  </p>
</div>


      <div className="max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          
         <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="50" cy="71" r="5" />
      <path d="M 33 27 L 33 39 C 33 55, 43 55, 43 61 L 57 61 C 57 55, 67 55, 67 39 L 67 27 M 43 27 L 43 35 C 43 42, 50 42, 50 42 C 50 42, 57 42, 57 35 L 57 27" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Terapiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Umumiy sogʻliqni saqlash, kasalliklarning oldini olish va davolash.</p>
</div>


          <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="#FEF2F2" />
    <g fill="#DC2626">
      <circle cx="42" cy="35" r="10" />
      <path d="M 42 49 C 30 49, 21 57, 21 66 C 21 68, 23 70, 25 70 L 53 70 C 51 66, 51 61, 53 57 C 50 51, 46 49, 42 49 Z" />
      <circle cx="65" cy="50" r="7" />
      <path d="M 65 60 C 58 60, 52 65, 52 71 C 52 72, 53 73, 54 73 L 76 73 C 77 73, 78 68, 78 66 C 77 62, 71 60, 65 60 Z" />
      <path d="M 65 25 L 65 35 M 60 30 L 70 30" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Pediatriya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Bolalar salomatligi, profilaktika va zamonaviy davolash usullari.</p>
</div>


          <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="#FEF2F2" />
    <path d="M 50 34 C 45 23, 27 23, 22 36 C 16 52, 36 67, 50 77 C 64 67, 84 52, 78 36 C 73 23, 55 23, 50 34 Z" fill="#DC2626" />
    <path d="M 28 50 L 37 50 L 42 32 L 48 65 L 53 43 L 57 54 L 62 50 L 72 50" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Kardiologiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Yurak-qon tomir tizimi kasalliklarini tashxislesh va davolash.</p>
</div>


          <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 50 25 C 32 25, 28 35, 28 48 C 28 62, 38 67, 44 72 L 56 72 C 62 67, 72 62, 72 48 C 72 35, 68 25, 50 25 Z" />
      <path d="M 50 25 L 50 72" />
      <path d="M 32 42 C 38 39, 42 45, 48 42" />
      <path d="M 30 54 C 36 51, 40 57, 48 54" />
      <path d="M 36 64 C 40 61, 44 65, 48 62" />
      <path d="M 68 42 C 62 39, 58 45, 52 42" />
      <path d="M 70 54 C 62 51, 60 57, 52 54" />
      <path d="M 64 64 C 60 61, 56 65, 52 62" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Nevrologiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Asab tizimi kasalliklari, bosh ogʻrigʻi va uyqu buzilishi.</p>
</div>


          <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 36 26 C 28 26, 24 33, 24 43 C 24 53, 28 60, 36 60 C 42 60, 42 46, 42 43 Z" />
      <path d="M 64 26 C 72 26, 76 33, 76 43 C 76 53, 72 60, 64 60 C 58 60, 58 46, 58 43 Z" />
      <path d="M 38 48 C 42 54, 46 58, 50 64 C 54 58, 58 54, 62 48" />
      <path d="M 50 64 L 50 78 M 44 72 L 50 78 L 56 72" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Urologiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Buyrak va siydik yoʻllari kasalliklarini samarali davolash.</p>
</div>


          <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 28 65 L 72 65" strokeWidth="6.5" />
      <path d="M 37 57 C 37 45, 41 38, 41 38" />
      <path d="M 52 57 C 52 42, 59 25, 59 18" />
      <path d="M 66 57 C 66 48, 70 42, 70 42" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Dermatologiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Teri kasalliklari, allergiya va kosmetologik xizmatlar.</p>
</div>


                      <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="45" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 28 65 L 72 65" strokeWidth="6.5" />
      <path d="M 37 57 C 37 45, 41 38, 41 38" />
      <path d="M 52 57 C 52 42, 59 25, 59 18" />
      <path d="M 66 57 C 66 48, 70 42, 70 42" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Dermatologiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Teri kasalliklari, allergiya va kosmetologik xizmatlar.</p>
</div>


         <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="40" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="50" cy="40" r="13" />
      <circle cx="50" cy="40" r="2.5" fill="#DC2626" />
      <path d="M 33,35 A 11,11 0 0,0 26,50 A 7,7 0 0,0 33,56" strokeWidth="3.5" />
      <path d="M 67,35 A 11,11 0 0,1 74,50 A 7,7 0 0,1 67,56" strokeWidth="3.5" />
      <path d="M 45,50 C 45,55 42,57 42,61 C 42,65 46,65 50,65 C 54,65 58,65 58,61 C 58,57 55,55 55,50" strokeWidth="4" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">LOR</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Burun, quloq, tomoq kasalliklarini davolash.</p>
</div>

         <div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="40" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 38,30 C 35,43 35,53 42,63 C 42,66 45,68 50,68 C 55,68 58,66 58,63 C 65,53 65,43 62,30" />
      <path d="M 40,42 Q 50,48 60,42" />
      <path d="M 42,52 Q 50,58 58,52" />
      <circle cx="50" cy="45" r="2.5" fill="#DC2626" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Endokrinologiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Gormonlar va metabolizm buzilishlarini davolash.</p>
</div>


<div className="flex flex-col items-center text-center p-6 shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-red-300 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
  <svg xmlns="http://w3.org" viewBox="0 0 100 100" width="80" height="80">
    <circle cx="50" cy="50" r="40" fill="#FEF2F2" />
    <g fill="none" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 22,50 C 32,33 68,33 78,50 C 68,67 32,67 22,50 Z" />
      <circle cx="50" cy="50" r="10" />
      <circle cx="50" cy="50" r="3" fill="#DC2626" />
    </g>
  </svg>
  <h1 className="font-bold text-xl sm:text-2xl text-slate-800 mt-4">Oftalmologiya</h1>
  <p className="text-gray-500 pt-2 text-sm sm:text-base">Koʻz kasalliklarini tashxislesh va davolash.</p>
</div>


        </div>
      </div>

      <div className="flex flex-col md:flex-row max-w-7xl mx-auto justify-between rounded-2xl bg-gradient-to-l from-white via-[#ffd2d2] to-[#ffbdbd] shadow-md overflow-hidden my-6">
  <div className="align-middle self-center p-6 md:p-10 lg:p-14 order-2 md:order-1 flex flex-col sm:flex-row gap-4 text-center sm:text-left">
    <svg className="shrink-0 mx-auto sm:mx-0" xmlns="http://w3.org" viewBox="0 0 100 100" width="100" height="100">
      <path d="M50,15 C35,2 10,12 10,40 C10,65 50,90 50,90 C50,90 90,65 90,40 C90,12 65,2 50,15 Z" fill="#DC2626" />
      <path d="M50,30 C41,20 24,25 24,38 C24,53 50,72 50,72 C50,72 76,53 76,38 C76,25 59,20 50,30 Z" fill="#FFFFFF" />
    </svg>
    <div className="self-center">
      <h1 className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-red-900 leading-tight">Sog‘lom bo‘lish — baxtli hayot demakdir!</h1>
      <p className="text-gray-600 pt-3 text-sm sm:text-base md:text-lg max-w-xl">Malakali shifokorlarimiz ko‘rigidan o‘ting va kasalliklarning oldini oling.</p>
    </div>
  </div>
  <img className="w-full md:w-1/2 lg:w-[45%] h-48 sm:h-64 md:h-72 lg:h-80 order-1 md:order-2 object-cover" src={shifo} alt="Bizning maqsadimiz" />
</div>

    </div>
  );
};

export default Tariffs;
