import React from 'react'
import rasm from '../assets/rasm.jpg'
import yurakcha from '../assets/yurakcha.jpg'
import soglom from '../assets/soglom.jpg'
import { Link } from 'react-router'
import Doctor1 from '../assets/Doctor1.jpg'
import Doctor2 from '../assets/Doctor2.jpg' 
import Doctor3 from '../assets/Doctor3.jpg'
import Doctor4 from '../assets/Doctor4.jpg'
import Doctor5 from '../assets/Doctor5.jpg'
import Doctor6 from '../assets/Doctor6.jpg'
import Doctor7 from '../assets/Doctor7.jpg'
import Doctor8 from '../assets/Doctor8.jpg'
import Doctor9 from '../assets/Doctor9.jpg'
import Doctor10 from '../assets/Doctor10.jpg'
import Logo from '../assets/Logo.png'

const Home = () => {
  return (
    <div className='pt-16 md:pt-24 overflow-x-hidden'>


<section
  style={{ backgroundImage: `url(${yurakcha})` }}
  className="relative flex items-center w-full h-[280px] sm:h-[380px] md:h-[450px] lg:h-[520px] px-5 sm:px-10 md:px-16 lg:px-20 bg-cover bg-[85%_center] sm:bg-center bg-no-repeat overflow-hidden"
>
  <div className="absolute" />

  <div className="relative z-10 flex flex-col items-start">
    <p className="inline-flex items-center gap-2 py-2 px-4 text-[10px] sm:text-xs md:text-sm hover:bg-red-800 hover:text-white transition lg:text-base font-medium text-red-700 bg-red-50/90 backdrop-blur-sm border border-red-200/80 rounded-full">
      <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
      Sizning sog'lig'ingiz - bizning g'amxo'rligimiz
    </p>

    <h1 className="max-w-[260px] sm:max-w-md md:max-w-xl lg:max-w-3xl mt-4 sm:mt-6 md:mt-8 lg:mt-10 text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-red-500 leading-tight">
      Madad Shifo — sog'lom{' '}
      <span className="text-red-600">hayot</span> sari{' '}
      <span className="text-red-600">bir qadam!</span>
    </h1>

    <Link
      to="xizmatlar"
      className="inline-flex items-center gap-3 sm:gap-4 mt-4 sm:mt-6 md:mt-8 lg:mt-10 px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm lg:text-base font-semibold text-white bg-gradient-to-r from-red-600 to-red-600 rounded-2xl shadow-md shadow-red-600/20 transition-all duration-200 hover:from-red-700 hover:to-rose-700"
    >
      <span>Xizmatlar</span>
      <span className="transition-transform duration-200 group-hover:translate-x-1">
        ➜
      </span>
    </Link>
  </div>
</section>







<div className='p-5 md:p-10'>
  <div className='flex-col w-full text-center md:text-left'>
    <h1 className='text-3xl md:text-5xl font-bold text-red-950'>Nega aynan biz?</h1>
    <p className='text-gray-600 text-base md:text-xl pt-3'>Biz sizning sog'lig'ingiz uchun eng yaxshi sharoitlarni yaratamiz.</p>
  </div>
  <div className='flex justify-center gap-5 w-full flex-wrap pt-5'>
    <div className='flex flex-col items-center text-center p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-86 min-h-70 rounded-2xl bg-white'>
      <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" className='mb-4 text-red-600 bg-red-200 w-15 h-15 p-2 rounded-full' fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
      <h1 className='font-bold text-2xl md:text-3xl text-slate-800'>Ishonchli xizmat</h1>
      <p className='text-gray-500 pt-2 text-lg md:text-2xl'>Har bir bemor biz uchun muhim.</p>
    </div>
    <div className='flex flex-col items-center text-center p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-86 min-h-70 rounded-2xl bg-white'>
      <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" className='mb-4 text-red-600 bg-red-200 w-15 h-15 p-2 rounded-full' fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
      <h1 className='font-bold text-2xl md:text-3xl text-slate-800'>Malakali shifokorlar</h1>
      <p className='text-gray-500 pt-2 text-lg md:text-2xl'>Tajribali va professional jamoa.</p>
    </div>
    <div className='flex flex-col items-center text-center p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-86 min-h-70 rounded-2xl bg-white'>
      <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" className='mb-4 text-red-600 bg-red-200 w-15 h-15 p-2 rounded-full' fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
      <h1 className='font-bold text-2xl md:text-3xl text-slate-800'>Qulay vaqt</h1>
      <p className='text-gray-500 pt-2 text-lg md:text-2xl'>Siz uchun qulay qabul vaqtlari.</p>
    </div>
    <div className='flex flex-col items-center text-center p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-86 min-h-70 rounded-2xl bg-white'>
      <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" className='mb-4 text-red-600 bg-red-100 w-15 h-15 p-2 rounded-full' fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        <line x1="12" y1="9" x2="12" y2="15"/>
        <line x1="9" y1="12" x2="15" y2="12"/>
      </svg>
      <h1 className='font-bold text-2xl md:text-3xl text-slate-800'>Zamonaviy uskunalar</h1>
      <p className='text-gray-500 pt-2 text-lg md:text-2xl'>Eng yangi tibbiy texnologiyalar.</p>
    </div>
  </div>
</div>

      <div className='flex flex-col md:flex-row w-[90%] justify-self-center justify-between rounded-lg bg-gradient-to-l from-white via-[#ffd2d2] to-[#ffbdbd] m-4 shadow-md overflow-hidden'> 
  <div className='align-middle self-center p-5 md:p-10 order-2 md:order-1'> 
    <h1 className='font-bold text-3xl md:text-5xl text-red-800'>Bizning maqsadimiz</h1> 
    <p className='text-gray-500 pt-4 md:pt-10 text-lg md:text-2xl'>
      Har bir inson o'z sog'lig'ini ishonchli qo'llarda his qilishi uchun sifatli tibbiy xizmat ko'rsatish, zamonaviy texnologiyalar va professional yondashuv asosida sog'lom jamiyatni shakllantirish.
    </p> 
  </div> 
  <img className='w-full md:w-1/2 lg:w-[45%] h-60 md:h-100 lg:h-120 order-1 md:order-2 object-cover' src={rasm} alt="Bizning maqsadimiz" /> 
</div>

   
      <div className='p-5 md:p-10'> 
  <div className='flex flex-col w-full mb-6 text-center md:text-left'> 
    <h1 className='text-3xl md:text-4xl font-bold text-red-950'>Bizning afzalliklarimiz</h1> 
  </div> 

  <div className='flex justify-center gap-5 w-full flex-wrap pt-5'> 
    <div className='flex flex-col p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-70 h-65 rounded-2xl bg-white'> 
      <div className='flex items-center justify-center mb-4 text-red-600 bg-red-50 w-16 h-16 rounded-full shadow-inner'>
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12A10 10 0 1 1 12 2a10 10 0 0 1 10 10z"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      </div>
      <h1 className='font-bold text-2xl text-slate-800'>24/7</h1> 
      <p className='text-gray-400 pt-2 text-base leading-snug'>Ishonchli aloqa</p> 
    </div> 

    <div className='flex flex-col p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-70 h-65 rounded-2xl bg-white'> 
      <div className='flex items-center justify-center mb-4 text-red-600 bg-red-50 w-16 h-16 rounded-full shadow-inner'>
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      </div>
      <h1 className='font-bold text-2xl text-slate-800'>Qulay narxlar</h1> 
      <p className='text-gray-400 pt-2 text-base leading-snug'>Sifatli xizmat —</p> 
    </div> 

    <div className='flex flex-col p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-70 h-65 rounded-2xl bg-white'> 
      <div className='flex items-center justify-center mb-4 text-red-600 bg-red-50 w-16 h-16 rounded-full shadow-inner'>
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 2H9.5a1 1 0 0 0-1 1v2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4.5V3a1 1 0 0 0-1-1z"/>
          <path d="M12 9v6M9 12h6"/>
        </svg>
      </div>
      <h1 className='font-bold text-2xl text-slate-800'>Zamonaviy texnika</h1> 
      <p className='text-gray-400 pt-2 text-base leading-snug'>Yangi avlod uskunalar</p> 
    </div> 

    <div className='flex flex-col p-5 shadow transition-shadow hover:shadow-gray-400 cursor-pointer hover:shadow-lg hover:outline-gray-600 w-full sm:w-70 h-65 rounded-2xl bg-white'> 
      <div className='flex items-center justify-center mb-4 text-red-600 bg-red-50 w-16 h-16 rounded-full shadow-inner'>
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </div>
      <h1 className='font-bold text-2xl text-slate-800'>Professional jamoa</h1> 
      <p className='text-gray-400 pt-2 text-base leading-snug'>Oliy toifali shifokorlar</p> 
    </div> 
  </div> 
</div>


      <div className='flex flex-col md:flex-row w-[90%] justify-self-center justify-between rounded-lg bg-gradient-to-l from-[#ffafaf] via-[#ffd2d2] to-[#ffbdbd] m-4 shadow-md overflow-hidden'> 
  <div className='align-middle self-center p-5 md:p-10 order-2 md:order-1'> 
    <h1 className='font-bold text-3xl md:text-5xl text-red-800'>Sog‘lom bo‘lish — baxtli hayot demakdir!</h1> 
    <p className='text-gray-500 pt-4 md:pt-10 text-lg md:text-2xl max-w-xl'>Malakali shifokorlarimiz ko‘rigidan o‘ting va kasalliklarning oldini oling.</p> 
  </div> 
  <img className='w-full md:w-1/2 lg:w-[45%] h-60 md:h-100 lg:h-120 order-1 md:order-2 object-cover' src={Logo} alt="Bizning maqsadimiz" /> 
</div>

      <h1 className='text-6xl text-red-950 font-bold p-10 flex justify-self-center'>Shifokorlar</h1>
       <div className="max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor1} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Ermetov Rasul Abdullaevich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Pediator</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 30 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : Oliy</p>
          </div>
          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor2} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Xolxojaev Raximjon Odilovich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Terapevt</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 30 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : Oliy</p>
          </div>
          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor3} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Isroilov Farhod Isroilovich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Uzi</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 36 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : Oliy</p>
          </div>

          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor4} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Dosnazarova Roza</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Endokrinolog</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 10 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : 2</p>
          </div>

          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor5} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Gofurov Ikromjon Maxmetovich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Travmotolog - ortoped</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 28 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : 1</p>
          </div>

          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor6} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Ergasheva Nozigul Qudratovna</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Kardiolog</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 30 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : Oliy</p>
          </div>

          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor7} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Axmedov Chori Elamonovich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Dermatolog</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 25 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : 1</p>
          </div>

          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor8} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Iskanderov Abbos Azamatovich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Urolog</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 20 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : Oliy</p>
          </div>

          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor9} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Yoldashev Narimon Tolaboyevich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>LOR</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 28 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : Oliy</p>
          </div>  

          <div className="flex-col items-center text-center shadow-md transition-all hover:shadow-xl border border-gray-100 hover:border-b-red-600 hover:bg-red-50 hover:border-red-600 w-full max-w-sm min-h-[260px] rounded-2xl bg-white cursor-pointer">
            <img className='w-full h-100 rounded-t-2xl object-cover' src={Doctor10} alt="" />
            <h1 className="font-bold sm:text-[22px] text-slate-800 mt-4">Xudoyberdiev Jasurbek Salimovich</h1>
            <p className='text-red-500 hover:text-red-700 transition'>Laborant</p>
            <p className="text-gray-500 transition hover:text-gray-700 text-sm sm:text-base">Tajriba : 14 yil</p>
            <p className='text-red-600 transition hover:text-red-800'>Toifa : 2</p>
          </div>  
        </div>
      </div>
      
    </div>
  )
}

export default Home
