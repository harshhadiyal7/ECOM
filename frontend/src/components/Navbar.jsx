import React from 'react';

const Navbar = () => {
  return (
    <header className="w-full border-b border-gray-200">
      {/* Top Black Bar */}
      <div className="bg-black text-white py-3 px-4 text-center text-sm">
        <p>
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! 
          <span className="font-bold underline ml-2 cursor-pointer">ShopNow</span>
        </p>
        <div className="absolute right-10 top-3 hidden md:block">
          <select className="bg-black border-none outline-none cursor-pointer">
            <option>English</option>
            <option>Spanish</option>
          </select>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-5 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wider">Exclusive</h1>

        {/* Links */}
        <ul className="hidden md:flex gap-10 font-medium">
          <li className="border-b border-black cursor-pointer">Home</li>
          <li className="hover:border-b border-black transition cursor-pointer">Contact</li>
          <li className="hover:border-b border-black transition cursor-pointer">About</li>
          <li className="hover:border-b border-black transition cursor-pointer">Sign Up</li>
        </ul>

        {/* Search & Actions */}
        <div className="flex items-center gap-6">
          <div className="relative hidden lg:block">
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              className="bg-[#F5F5F5] py-2 px-4 pr-10 rounded text-sm w-64 outline-none"
            />
            <span className="absolute right-3 top-2 cursor-pointer"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 20L16.2223 16.2156M18.3158 11.1579C18.3158 13.0563 17.5617 14.8769 16.2193 16.2193C14.8769 17.5617 13.0563 18.3158 11.1579 18.3158C9.2595 18.3158 7.43886 17.5617 6.0965 16.2193C4.75413 14.8769 4 13.0563 4 11.1579C4 9.2595 4.75413 7.43886 6.0965 6.0965C7.43886 4.75413 9.2595 4 11.1579 4C13.0563 4 14.8769 4.75413 16.2193 6.0965C17.5617 7.43886 18.3158 9.2595 18.3158 11.1579V11.1579Z" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
</svg>
</span>
          </div>
          
          <div className="flex gap-4 text-xl">
            {/* <button className="hover:scale-110 transition">♡</button> */}
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11 7C8.239 7 6 9.216 6 11.95C6 14.157 6.875 19.395 15.488 24.69C15.6423 24.7839 15.8194 24.8335 16 24.8335C16.1806 24.8335 16.3577 24.7839 16.512 24.69C25.125 19.395 26 14.157 26 11.95C26 9.216 23.761 7 21 7C18.239 7 16 10 16 10C16 10 13.761 7 11 7Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

           <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11 27C11.5523 27 12 26.5523 12 26C12 25.4477 11.5523 25 11 25C10.4477 25 10 25.4477 10 26C10 26.5523 10.4477 27 11 27Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25 27C25.5523 27 26 26.5523 26 26C26 25.4477 25.5523 25 25 25C24.4477 25 24 25.4477 24 26C24 26.5523 24.4477 27 25 27Z" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M3 5H7L10 22H26" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 16.667H25.59C25.7056 16.6671 25.8177 16.6271 25.9072 16.5538C25.9966 16.4805 26.0579 16.3785 26.0806 16.2651L27.8806 7.26512C27.8951 7.19255 27.8934 7.11765 27.8755 7.04585C27.8575 6.97404 27.8239 6.90711 27.7769 6.84989C27.73 6.79267 27.6709 6.74658 27.604 6.71495C27.5371 6.68332 27.464 6.66694 27.39 6.66699H8" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;