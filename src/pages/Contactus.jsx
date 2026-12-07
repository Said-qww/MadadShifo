import React, { useState } from 'react';

const Contactus = () => {
  const [phone, setPhone] = useState('');

  const handleChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 9);
    setPhone(val);
  };

  return (
    <div className="bg-red-500 pt-16 md:pt-30 px-2 sm:px-4">
      <h1 className='font-bold text-4xl sm:text-5xl md:text-6xl text-red-50 flex justify-self-center text-center'>Contact Us</h1>
      <div className='flex flex-col xl:flex-row items-center xl:items-stretch justify-center gap-6 xl:gap-10 text-center m-2 sm:m-3 p-2 sm:p-3 rounded-2xl xl:h-150'>
        <div className='flex w-full xl:w-180 flex-wrap justify-center xl:justify-start xl:h-100'>
          <div className='rounded-xl border-0 bg-white w-full sm:w-65 h-60 m-2 transition hover:shadow-2xl hover:border-red-500 hover:border p-3'>
            <div className="inline-flex items-center justify-center w-15 h-15 rounded-full bg-red-500 text-white shadow-md">
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h1 className='font-bold text-2xl'>Telefon</h1>
            <p className='text-gray-600'>+998 95 512 03 03</p>
          </div>
          <div className='rounded-xl border-0 bg-white w-full sm:w-65 h-60 m-2 transition hover:shadow-2xl hover:border-red-500 hover:border p-3'>
            <div className="inline-flex items-center justify-center w-15 h-15 rounded-full bg-red-500 text-white shadow-md">
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
            <h1 className='font-bold text-2xl'>Instagram</h1>
            <p className='text-gray-600'>madadshifo_</p>
          </div>
          <div className='rounded-xl border-0 bg-white w-full sm:w-65 h-60 m-2 transition hover:shadow-2xl hover:border-red-500 hover:border p-3'>
            <div className="inline-flex items-center justify-center w-15 h-15 rounded-full bg-red-500 text-white shadow-md">
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                <path d="M12 21c-4.5-4.5-7-8.2-7-11a7 7 0 1 1 14 0c0 2.8-2.5 6.5-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>
            <h1 className='font-bold text-2xl'>Tashrif buyuring</h1>
            <p className='text-gray-600'>Manzil : G‘azalkent, Toshkent Viloyati, Узбекистан</p>
          </div>
          <div className='rounded-xl border-0 bg-white w-full sm:w-65 h-60 m-2 transition hover:shadow-2xl hover:border-red-500 hover:border p-3'>
            <div className="inline-flex items-center justify-center w-15 h-15 rounded-full bg-red-500 text-white shadow-md">
              <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" className="w-10 h-10">
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12.5 3.5C7.53 3.5 3.5 7.23 3.5 11.83c0 1.98.75 3.8 2 5.23l-.85 2.94 3.16-.99c1.4.65 2.99 1.02 4.69 1.02 4.97 0 9-3.73 9-8.33s-4.03-8.2-9-8.2Z" />
                <circle cx="8.8" cy="11.8" r="1.2" fill="currentColor" />
                <circle cx="12.5" cy="11.8" r="1.2" fill="currentColor" />
                <circle cx="16.2" cy="11.8" r="1.2" fill="currentColor" />
              </svg>
            </div>
            <h1 className='font-bold text-2xl'>Bizga yozing</h1>
            <p className='text-gray-600'>Telegramdan bizga morojaat qiling</p>
          </div>
        </div>

        <form className='bg-white m-2 sm:m-3 w-full max-w-155 xl:w-155 h-auto xl:h-150 rounded-2xl shadow-2xl p-5 sm:p-8 transition hover:border-red-500 border-0 hover:border'>
          <h1 className='text-2xl font-bold text-red-950'>Yozilish</h1>
          <div>
            <div className='m-2 justify-center gap-5 flex-col'>
              <label htmlFor="firstName" className='text-xl sm:text-2xl flex px-2 sm:px-6 p-1'>Ism :</label>
              <div className="flex items-center justify-self-center w-full border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-red-500">
                <input
                  id="firstName"
                  type="text"
                  placeholder="Ismingizni yozing"
                  className="w-full px-3 py-2 text-gray-900 focus:outline-none"
                />
              </div>
            </div>
            <div className='m-2 justify-center gap-5 flex-col'>
              <label htmlFor="lastName" className='text-xl sm:text-2xl flex px-2 sm:px-6 p-1'>Familiya :</label>
              <div className="flex items-center justify-self-center w-full border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-red-500">
                <input
                  id="lastName"
                  type="text"
                  placeholder="Familiyangizni yozing"
                  className="w-full px-3 py-2 text-gray-900 focus:outline-none"
                />
              </div>
            </div>
            <div className='m-2 justify-center gap-5 flex-col'>
              <label htmlFor="phoneInput" className='text-xl sm:text-2xl flex px-2 sm:px-6 p-1'>Telefon :</label>
              <div className="flex items-center justify-self-center w-full border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-red-500">
                <span className="px-3 py-2 bg-gray-100 text-red-700 font-medium border-r border-gray-300">
                  +998
                </span>
                <input
                  id="phoneInput"
                  type="tel"
                  value={phone}
                  onChange={handleChange}
                  placeholder="000000000"
                  className="w-full px-3 py-2 text-gray-900 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="messageInput" className='text-xl sm:text-2xl flex px-2 sm:px-6 p-1'>Xat :</label>
              <textarea
                id="messageInput"
                rows={4}
                placeholder="Bu yerga yozing..."
                className="w-full rounded-xl border border-slate-200 focus:placeholder:text-red-500 bg-white px-4 py-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-red-500 dark:text-red-700"
              />
            </div>
            <button type='submit' className='text-white hover:bg-red-700 transition bg-red-500 rounded-2xl p-3 mt-3 w-full border-0'>
              Yuborish
            </button>
          </div>
        </form>
      </div>

      <h1 className='text-white flex justify-self-center font-bold text-3xl mt-12 xl:mt-20'>Manzil</h1>
      

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2413.185532794908!2d69.76982028121576!3d41.568074750181026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38af1b55e5415b0f%3A0xd146c11ce2bf14ad!2sMadad%20shifo!5e0!3m2!1sru!2s!4v1794832295519!5m2!1sru!2s"
        allowFullScreen=""
        loading="lazy"
        className='flex justify-self-center w-full max-w-300 xl:w-300 h-80 sm:h-110 xl:h-150 pb-5 pt-3 mt-5'
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>
  );
};

export default Contactus;
