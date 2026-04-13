import React from 'react';

const Home = () => {
    // Mock data for the Explore Our Products section
    const products = [
        { id: 1, name: "Breed Dry Dog Food", price: 100, rating: 35, img: "dog-food.png", tag: null },
        { id: 2, name: "CANON EOS DSLR Camera", price: 360, rating: 95, img: "camera.png", tag: null },
        { id: 3, name: "ASUS FHD Gaming Laptop", price: 700, rating: 325, img: "laptop.png", tag: null },
        { id: 4, name: "Curology Product Set", price: 500, rating: 145, img: "curology.png", tag: null },
        { id: 5, name: "Kids Electric Car", price: 960, rating: 65, img: "car.png", tag: "NEW", color: "red" },
        { id: 6, name: "Jr. Zoom Soccer Cleats", price: 1160, rating: 35, img: "cleats.png", tag: null },
        { id: 7, name: "GP11 Shooter USB Gamepad", price: 660, rating: 55, img: "gamepad.png", tag: "NEW", color: "black" },
        { id: 8, name: "Quilted Satin Jacket", price: 660, rating: 55, img: "jacket.png", tag: null },
    ];

    // Mock data for Best Selling section
    const bestSellers = [
        { id: 1, name: "The north coat", price: 260, oldPrice: 360, rating: 65, img: "coat.png" },
        { id: 2, name: "Gucci duffle bag", price: 960, oldPrice: 1160, rating: 65, img: "bag.png" },
        { id: 3, name: "RGB liquid CPU Cooler", price: 160, oldPrice: 170, rating: 65, img: "cooler.png" },
        { id: 4, name: "Small BookSelf", price: 360, oldPrice: null, rating: 65, img: "shelf.png" },
    ];

    const serviceData = [
        {
            id: 1,
            icon: "🚚", // Replace with Lucide-react 'Truck' icon if preferred
            title: "FREE AND FAST DELIVERY",
            description: "Free delivery for all orders over $140",
        },
        {
            id: 2,
            icon: "🎧", // Replace with Lucide-react 'Headphones' icon if preferred
            title: "24/7 CUSTOMER SERVICE",
            description: "Friendly 24/7 customer support",
        },
        {
            id: 3,
            icon: "🛡️", // Replace with Lucide-react 'ShieldCheck' icon if preferred
            title: "MONEY BACK GUARANTEE",
            description: "We return money within 30 days",
        },
    ];
    return (
        <div className="font-sans text-[#000000]">

            {/* --- HERO SECTION --- */}
            <section className="container mx-auto px-4 flex flex-col md:flex-row gap-10 pt-10">
                <aside className="w-full md:w-1/4 border-r border-gray-200 pr-4 hidden md:block">
                    <ul className="space-y-4 text-sm font-medium">
                        <li className="flex justify-between items-center cursor-pointer">Woman's Fashion <span>&gt;</span></li>
                        <li className="flex justify-between items-center cursor-pointer">Men's Fashion <span>&gt;</span></li>
                        <li className="cursor-pointer">Electronics</li>
                        <li className="cursor-pointer">Home & Lifestyle</li>
                        <li className="cursor-pointer">Medicine</li>
                        <li className="cursor-pointer">Sports & Outdoor</li>
                        <li className="cursor-pointer">Baby's & Toys</li>
                        <li className="cursor-pointer">Groceries & Pets</li>
                        <li className="cursor-pointer">Health & Beauty</li>
                    </ul>
                </aside>

                <div className="flex-1 bg-black text-white p-12 flex items-center relative overflow-hidden h-[350px]">
                    <div className="z-10 space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="text-3xl">🍎</span>
                            <span className="text-sm">iPhone 14 Series</span>
                        </div>
                        <h1 className="text-5xl font-bold leading-tight">Up to 10% <br /> off Voucher</h1>
                        <button className="flex items-center gap-2 border-b border-white pb-1 font-medium mt-4">
                            Shop Now <span>→</span>
                        </button>
                    </div>
                    <img src="https://www.apple.com/newsroom/images/product/iphone/standard/Apple-iPhone-14-Pro-iPhone-14-Pro-Max-hero-220907_Full-Bleed-Image.jpg.large.jpg" className="absolute right-10 bottom-0 w-1/2 object-contain" alt="iPhone" />
                </div>
            </section>

            {/* --- FLASH SALES SECTION --- */}
            <section className="container mx-auto px-4 py-20 border-b border-gray-200">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                    <span className="text-[#DB4444] font-bold">Today's</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end gap-12 mb-10">
                    <h2 className="text-4xl font-bold">Flash Sales</h2>
                    <div className="flex items-center gap-4 text-center">
                        <div><p className="text-xs font-bold">Days</p><p className="text-3xl font-bold">03</p></div>
                        <span className="text-[#E07575] text-2xl font-bold">:</span>
                        <div><p className="text-xs font-bold">Hours</p><p className="text-3xl font-bold">23</p></div>
                        <span className="text-[#E07575] text-2xl font-bold">:</span>
                        <div><p className="text-xs font-bold">Minutes</p><p className="text-3xl font-bold">19</p></div>
                        <span className="text-[#E07575] text-2xl font-bold">:</span>
                        <div><p className="text-xs font-bold">Seconds</p><p className="text-3xl font-bold">56</p></div>

                    </div>
                   
                </div>

                {/* card */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="group">
                        <div className="bg-[#F5F5F5] h-64 relative flex items-center justify-center p-10">
                            <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-1 rounded">-40%</span>
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfnh1Xt4PcwhkGXzLOziv9gELExwwHDVSEfA&s" alt="Gamepad" />
                            <button className="absolute bottom-0 w-full bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition">Add To Cart</button>
                        </div>
                        <div className="mt-4 space-y-1">
                            <h4 className="font-bold">HAVIT HV-G92 Gamepad</h4>
                            <div className="flex gap-3"><span className="text-[#DB4444] font-bold">$120</span><span className="text-gray-400 line-through">$160</span></div>
                            <div className="text-[#FFAD33]">★★★★★ <span className="text-gray-400 text-sm">(88)</span></div>
                        </div>
                    </div>

                    <div className="group">
                        <div className="bg-[#F5F5F5] h-64 relative flex items-center justify-center p-10">
                            <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-1 rounded">-40%</span>
                            <img src="https://dukaan.b-cdn.net/700x700/webp/projecteagle/images/b8ff8841-32d9-4d3b-98a7-45b51c1a0679.jpg" alt="Gamepad" />
                            <button className="absolute bottom-0 w-full bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition">Add To Cart</button>
                        </div>
                        <div className="mt-4 space-y-1">
                            <h4 className="font-bold">HAVIT HV-G92 Gamepad</h4>
                            <div className="flex gap-3"><span className="text-[#DB4444] font-bold">$120</span><span className="text-gray-400 line-through">$160</span></div>
                            <div className="text-[#FFAD33]">★★★★★ <span className="text-gray-400 text-sm">(88)</span></div>
                        </div>
                    </div>

                    <div className="group">
                        <div className="bg-[#F5F5F5] h-64 relative flex items-center justify-center p-10">
                            <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-1 rounded">-40%</span>
                            <img src="https://zebronics.com/cdn/shop/files/Zeb-KM2100-pic1.jpg?v=1745837478&width=2048" alt="Gamepad" />
                            <button className="absolute bottom-0 w-full bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition">Add To Cart</button>
                        </div>
                        <div className="mt-4 space-y-1">
                            <h4 className="font-bold">HAVIT HV-G92 Gamepad</h4>
                            <div className="flex gap-3"><span className="text-[#DB4444] font-bold">$120</span><span className="text-gray-400 line-through">$160</span></div>
                            <div className="text-[#FFAD33]">★★★★★ <span className="text-gray-400 text-sm">(88)</span></div>
                        </div>
                    </div>

                    <div className="group">
                        <div className="bg-[#F5F5F5] h-64 relative flex items-center justify-center p-10">
                            <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-1 rounded">-40%</span>
                            <img src="https://m.media-amazon.com/images/I/71vm32j2InL._AC_UF1000,1000_QL80_.jpg" alt="Gamepad" />
                            <button className="absolute bottom-0 w-full bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition">Add To Cart</button>
                        </div>
                        <div className="mt-4 space-y-1">
                            <h4 className="font-bold">HAVIT HV-G92 Gamepad</h4>
                            <div className="flex gap-3"><span className="text-[#DB4444] font-bold">$120</span><span className="text-gray-400 line-through">$160</span></div>
                            <div className="text-[#FFAD33]">★★★★★ <span className="text-gray-400 text-sm">(88)</span></div>
                        </div>
                    </div>

                </div>


                <div className="flex justify-center mt-12">
                    <button className="bg-[#DB4444] text-white px-12 py-4 rounded-sm">View All Products</button>
                </div>
            </section>

            {/* --- BROWSE BY CATEGORY --- */}
            <section className="container mx-auto px-4 py-20 border-b border-gray-200">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                    <span className="text-[#DB4444] font-bold">Categories</span>
                </div>
                <h2 className="text-4xl font-bold mb-10">Browse By Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
                    {['Phones', 'Computers', 'SmartWatch', 'Camera', 'HeadPhones', 'Gaming'].map((cat) => (
                        <div key={cat} className={`border border-gray-200 rounded p-8 flex flex-col items-center gap-4 cursor-pointer hover:bg-[#DB4444] hover:text-white transition ${cat === 'Camera' ? 'bg-[#DB4444] text-white border-[#DB4444]' : ''}`}>
                            <div className="text-3xl"><svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_815_868)">
                                    <path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M25.6665 7H31.1353" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M28 44.0049V44.0302" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                                    <line x1="15.1665" y1="39.833" x2="40.8332" y2="39.833" stroke="black" stroke-width="2" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_815_868">
                                        <rect width="56" height="56" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                            </div>
                            <p className="text-sm font-medium">{cat}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- BEST SELLING PRODUCTS SECTION--- */}
            <section className="container mx-auto px-4 py-20">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                    <span className="text-[#DB4444] font-bold">This Month</span>
                </div>
                <div className="flex justify-between items-end mb-10">
                    <h2 className="text-4xl font-bold">Best Selling Products</h2>
                    <button className="bg-[#DB4444] text-white px-10 py-3 rounded-sm font-medium hover:bg-red-600 transition">View All</button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {bestSellers.map((product) => (
                        <div key={product.id} className="group">
                            <div className="bg-[#F5F5F5] h-64 relative flex items-center justify-center p-10 rounded-sm">
                                <img src="https://m.media-amazon.com/images/I/81np0hboC5L._AC_UY1100_.jpg" alt={product.name} className="max-h-full object-contain" />
                                <div className="absolute top-3 right-3 flex flex-col gap-2">
                                    <button className="bg-white p-2 rounded-full shadow-sm text-xs">♡</button>
                                    <button className="bg-white p-2 rounded-full shadow-sm text-xs">👁</button>
                                </div>
                            </div>
                            <div className="mt-4 space-y-2">
                                <h4 className="font-bold">{product.name}</h4>
                                <div className="flex gap-3">
                                    <span className="text-[#DB4444] font-bold">${product.price}</span>
                                    {product.oldPrice && <span className="text-gray-400 line-through">${product.oldPrice}</span>}
                                </div>
                                <div className="text-[#FFAD33] text-sm">★★★★★ <span className="text-gray-400 text-xs font-bold">({product.rating})</span></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- MUSIC EXPERIENCE PROMO--- */}
            <section className="container mx-auto px-4 py-10">
                <div className="bg-black rounded-sm text-white p-12 flex flex-col md:flex-row items-center justify-between overflow-hidden relative">
                    <div className="z-10 space-y-8">
                        <p className="text-[#00FF66] font-bold">Categories</p>
                        <h2 className="text-5xl font-bold leading-tight">Enhance Your <br /> Music Experience</h2>
                        <div className="flex gap-4">
                            {['23 Hours', '05 Days', '59 Mins', '35 Secs'].map((t, i) => (
                                <div key={i} className="w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center text-black">
                                    <span className="text-xs font-bold leading-none">{t.split(' ')[0]}</span>
                                    <span className="text-[10px]">{t.split(' ')[1]}</span>
                                </div>
                            ))}
                        </div>
                        <button className="bg-[#00FF66] text-white px-10 py-4 rounded-sm font-bold hover:bg-green-500 transition">Buy Now!</button>
                    </div>
                    <div className="relative mt-10 md:mt-0">
                        <div className="absolute inset-0 bg-gray-500 blur-[100px] opacity-30 rounded-full"></div>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDderxLGtGTJgoudSeZAAeu7XOquEQbH5aXA&s" className="relative z-10 w-full max-w-[500px] object-contain" alt="Speaker" />
                    </div>
                </div>
            </section>

            {/* --- EXPLORE OUR PRODUCTS SECTION --- */}
            <section className="container mx-auto px-4 py-16">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                    <span className="text-[#DB4444] font-bold">Our Products</span>
                </div>
                <div className="flex justify-between items-end mb-10">
                    <h2 className="text-3xl font-bold tracking-wider">Explore Our Products</h2>
                    <div className="flex gap-2">
                        <button className="bg-[#F5F5F5] p-3 rounded-full">←</button>
                        <button className="bg-[#F5F5F5] p-3 rounded-full">→</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group cursor-pointer">
                            <div className="relative bg-[#F5F5F5] rounded-sm h-[250px] flex items-center justify-center p-10">
                                {product.tag && (
                                    <span className="absolute top-3 left-3 bg-[#00FF66] text-white text-xs px-3 py-1 rounded">
                                        {product.tag}
                                    </span>
                                )}
                                <img src="https://i.ytimg.com/vi/LLYhDk5ExYM/maxresdefault.jpg" alt={product.name} className="max-h-full object-contain" />
                                <div className="absolute top-3 right-3 flex flex-col gap-2">
                                    <button className="bg-white p-2 rounded-full hover:bg-[#DB4444] hover:text-white transition shadow-sm">♡</button>
                                    <button className="bg-white p-2 rounded-full hover:bg-[#DB4444] hover:text-white transition shadow-sm">👁</button>
                                </div>
                                <button className="absolute bottom-0 w-full bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Add To Cart
                                </button>
                            </div>
                            <div className="mt-4 space-y-2">
                                <h3 className="font-bold text-base">{product.name}</h3>
                                <div className="flex items-center gap-3">
                                    <span className="text-[#DB4444] font-bold">${product.price}</span>
                                    <div className="flex text-[#FFAD33] text-sm">★★★★★</div>
                                    <span className="text-gray-400 text-xs font-bold">({product.rating})</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center mt-16">
                    <button className="bg-[#DB4444] text-white px-12 py-4 rounded-sm font-medium hover:bg-red-600 transition">
                        View All Products
                    </button>
                </div>
            </section>

            {/* --- NEW ARRIVAL SECTION --- */}
            <section className="container mx-auto px-4 py-16">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                    <span className="text-[#DB4444] font-bold">Featured</span>
                </div>
                <h2 className="text-3xl font-bold tracking-wider mb-10">New Arrival</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
                    <div className="md:col-span-2 md:row-span-2 bg-black rounded-sm relative text-white p-8 flex flex-col justify-end overflow-hidden group">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Black_and_white_Playstation_5_base_edition_with_controller.png/250px-Black_and_white_Playstation_5_base_edition_with_controller.png" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] object-contain group-hover:scale-105 transition-transform duration-500" alt="PS5" />
                        <div className="relative z-10 max-w-[240px]">
                            <h4 className="text-2xl font-bold">PlayStation 5</h4>
                            <p className="text-sm my-3 text-gray-200">Black and White version of the PS5 coming out on sale.</p>
                            <button className="border-b border-gray-400 font-bold hover:text-[#DB4444] transition">Shop Now</button>
                        </div>
                    </div>
                    {/* ... Other grid items (Women's Collection, Speakers, Perfume) ... */}
                </div>
            </section>

            {/* --- SERVICE FEATURES --- */}
            <section className="container mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    {serviceData.map((service) => (
                        <div key={service.id} className="flex flex-col items-center space-y-4">
                            {/* The double-circle icon design */}
                            <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center border-[10px] border-gray-100">
                                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white text-xl">
                                    {service.icon}
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="space-y-2">
                                <h3 className="font-extrabold text-lg uppercase tracking-wider">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;