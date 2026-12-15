import React from 'react'

function Navbar() {
  return (
    <>
    <div className='h-12 w-full bg-[#3e2914]/70 backdrop-blur-md sticky top-0 z-100  '>
       <li className='flex justify-evenly pt-4 sm:pt-3 text-[10px] md:text-[15px]'>
        <ul className='hover:border-b-2 inline-block hover:scale-115 hover:[text-shadow:0_0_15px_rgba(96,165,250,1)] transition-all duration-500 ease-out border-blue-400 hove '><a href="#CharacterArt">Character Art</a></ul>
        <ul  className='hover:border-b-2 inline-block hover:scale-115 hover:[text-shadow:0_0_15px_rgba(96,165,250,1)] transition-all duration-500 ease-out border-blue-400 hove '><a href="#PixelArt">Pixel Art</a></ul>
        <ul   className='hover:border-b-2 inline-block hover:scale-115 hover:[text-shadow:0_0_15px_rgba(96,165,250,1)] transition-all duration-500 ease-out border-blue-400 hove '><a href="">Art Timelapses</a></ul>
        <ul   className='hover:border-b-2 inline-block hover:scale-115 hover:[text-shadow:0_0_15px_rgba(96,165,250,1)] transition-all duration-500 ease-out border-blue-400 hove '><a href="">Detailed Pieces</a></ul>
        <ul   className='hover:border-b-2 inline-block hover:scale-115 hover:[text-shadow:0_0_15px_rgba(96,165,250,1)] transition-all duration-500 ease-out border-blue-400 hove '><a href="">Emotes</a></ul>
       </li>
    </div>
    </>
  )
}

export default Navbar