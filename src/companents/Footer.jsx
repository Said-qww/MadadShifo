import React from 'react'
import Logo from '../assets/Logo.png'

const Footer = () => {
  return (
    <footer className='bg-[#E31B23] w-full min-h-50 p-6 flex flex-col md:flex-row justify-evenly items-center text-white gap-6'>

      <div className='flex flex-col sm:flex-row items-center text-center sm:text-left gap-4'>
        <svg xmlns="http://w3.org" viewBox="0 0 850 460" width="230" height="130">
  <defs>
    <filter id="whiteGlow" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
  <g filter="url(#whiteGlow)">
    <circle cx="42" cy="285" r="34" fill="#ffffff" />
    <path d="M 70 274
             L 214 274
             L 232 192
             L 252 282
             L 282 10
             L 318 445
             L 346 267
             L 334 267
             L 314 375
             L 282 95
             L 254 312
             L 232 235
             L 218 294
             L 70 294 Z"
          fill="#ffffff" />
    <rect x="695" y="272" width="135" height="22" rx="2" fill="#ffffff" />
    <path d="M 340 282
             C 336 182, 380 102, 445 102
             C 485 102, 510 129, 522 159
             C 542 122, 585 99, 635 99
             C 708 99, 752 155, 752 219
             C 752 309, 640 379, 426 439
             C 575 372, 698 302, 698 223
             C 698 172, 664 139, 618 139
             C 572 139, 540 165, 522 199
             C 504 165, 476 139, 438 139
             C 386 139, 348 195, 340 282 Z"
          fill="#ffffff" />
  </g>
</svg>


        <div>
          <h1 className='font-bold text-white text-3xl md:text-4xl'>
            Madad Shifo
          </h1>
          <p className='text-white text-sm md:text-base'>
            Sizning sog‘ligingiz — bizning g‘amxo‘rligimiz
          </p>
        </div>
      </div>

      <div className='flex flex-col items-center md:items-start text-center md:text-left'>

        <div className='flex mt-2 gap-2 items-center'>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <p>Telefon:</p>
          <p className='text-white hover:text-rose-300 transition'>
            +998 95 512 03 03
          </p>
        </div>

        <div className='flex mt-3 gap-2 items-center'>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <p className='text-sm md:text-base'>
            G‘azalkent, Toshkent viloyati, O‘zbekiston
          </p>
        </div>

        <div className='flex mt-3'>
          <a href="https://www.instagram.com/madadshifo_/" target="_blank" rel="noreferrer" className='flex items-center gap-2'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
            <p className='text-sm md:text-base'>
              Instagram: <p className='hover:text-rose-300 transition inline'>madadshifo_</p>
            </p>
          </a>
        </div>

      </div>

    </footer>
  )
}

export default Footer
