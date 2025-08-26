import React from "react";
import { BadgePercent, ChevronUp, Heart } from "lucide-react";
import { MdOutlineStarPurple500, MdStarPurple500 } from "react-icons/md";

const Sidebar = () => {
  return (
    <div className="min-h-screen flex my-16 mx-[4%] gap-16 ">
      {/* left sidebar */}
      <div className="bg-[#f8f8f8] w-1/3 px-8 py-5 sticky space-y-6 top-8 max-h-[calc(100vh-2rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
        <div className="mb-5 ">
          <h1 className="text-xl font-medium pb-3">Categories</h1>
          <div className="text-md  max-h-32 overflow-y-auto custom-scrollbar">
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Furniture
            </div>
            <div>
              <input type="checkbox" name="" id="" /> Book
            </div>
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Vegetable
            </div>
            <div>
              <input type="checkbox" name="" id="" /> Bag
            </div>
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Shoes
            </div>
          </div>
        </div>

        <div className="mb-5">
          <h1 className="text-xl font-medium pb-3">Brand</h1>
          <div className="text-md  max-h-32 overflow-y-auto custom-scrollbar">
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Couture Edge
            </div>
            <div>
              <input type="checkbox" name="" id="" /> Glamour Gaze
            </div>
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Urban Chic
            </div>
            <div>
              <input type="checkbox" name="" id="" /> VogueVista
            </div>
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Velocity Vibe
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-xl font-medium pb-3">Colours</h1>
          <div className="text-md  max-h-32 overflow-y-auto custom-scrollbar">
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Blue
            </div>
            <div>
              <input type="checkbox" name="" id="" /> Green
            </div>
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Red
            </div>
            <div>
              <input type="checkbox" name="" id="" /> Beige
            </div>
            <div className="py-2">
              <input type="checkbox" name="" id="" /> Black
            </div>
          </div>
        </div>

        <div className="border-b border-gray-200 pb-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-800">Rating</h3>
                          <button className="text-gray-800 ">
                            <ChevronUp/>
                          </button>
                        </div>
                        <div className="space-y-2">
                         
                            <label  className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                              <div className="flex items-center gap-1">
                                
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                               
                                <span className="text-sm text-gray-600 ml-1">5 Star</span>
                              </div>
                            </label>
        
                            <label  className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                              <div className="flex items-center gap-1">
                                
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                               
                                <span className="text-sm text-gray-600 ml-1">4 Star</span>
                              </div>
                            </label>
        
                            <label  className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                              <div className="flex items-center gap-1">
                                
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                               
                                <span className="text-sm text-gray-600 ml-1">3 Star</span>
                              </div>
                            </label>
        
                            <label  className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                              <div className="flex items-center gap-1">
                                
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                               
                                <span className="text-sm text-gray-600 ml-1">2 Star</span>
                              </div>
                            </label>
        
                            <label  className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                              <div className="flex items-center gap-1">
                                
                                  <MdOutlineStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500 color='orange'/>
                                  <MdStarPurple500  color='orange'/>
                               
                                <span className="text-sm text-gray-600 ml-1">1 Star</span>
                              </div>
                            </label>
                        
                        </div>
                      </div>
      </div>
      {/* right */}

      <div>
        <div className="">
          <img
            className="w-[65vw]"
            src="https://themes.pixelstrap.com/multikart/assets/images/inner-page/banner/1.png"
            alt=""
          />
        </div>

        <div className="flex justify-between items-center bg-[#f8f8f8] px-6 py-6 my-8">
          <div className="flex gap-5">
            <div>
              <select className="border bg-white border-gray-300 outline-none px-4  py-2 text-md text-[#777777]">
                <option>Ascending Order</option>
                <option>Descending Order</option>
              </select>
            </div>

            <div>
              <select className="border bg-white border-gray-300 outline-none px-4  py-2 text-md text-[#777777]">
                <option>Ascending Order</option>
                <option>Descending Order</option>
              </select>
            </div>
          </div>

          <div className="flex gap-5">
            <div className="p-3 border border-gray-300 bg-white">
              <img
                className="w-[15px] h-[15px]"
                src="https://themes.pixelstrap.com/multikart/assets/images/inner-page/icon/2.png"
                alt=""
              />
            </div>
            <div className="p-3 border border-gray-300 bg-white">
              <img
                className="w-[15px] h-[15px]"
                src="https://themes.pixelstrap.com/multikart/assets/images/inner-page/icon/3.png"
                alt=""
              />
            </div>
            <div className="p-3 border border-gray-300 bg-white">
              <img
                className="w-[15px] h-[15px]"
                src="https://themes.pixelstrap.com/multikart/assets/images/inner-page/icon/4.png"
                alt=""
              />
            </div>
            <div className="p-3 border border-gray-300 bg-white">
              <img
                className="w-[15px] h-[15px]"
                src="https://themes.pixelstrap.com/multikart/assets/images/inner-page/icon/list.png"
                alt=""
              />
            </div>
          </div>
        </div>

        {/* <div className="flex gap-10">
          <div>
            <div className="w-[30%] border p-3">
              <img
                src="https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/5.jpg"
                alt=""
              />
            </div>
            <p>Couture Edge</p>
            <p>Purple Mini Dress</p>
            <p>$ 4.34 $5.00 5% Off</p>
          </div>
          <div>
            <div className="w-[30%] border p-3">
              <img
                src="https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/6.jpg"
                alt=""
              />
            </div>
          </div>
          <div>
            <div className="w-[30%] border p-3">
              <img
                src="https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/7.jpg"
                alt=""
              />
            </div>
          </div>
        </div> */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/5.jpg' className="w-full h-full object-cover"></img>
                  </div>
                  <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Couture Edge</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Purple Mini Dress</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$3.40</span>
                    <span className="text-lg  line-through text-gray-400">$5.00</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/6.jpg' className="w-full h-full object-cover"></img>
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-orange-400">
                      <path d="M12 21s-6.716-4.35-9.193-8.21C.051 9.705 1.27 6.2 4.374 5.267 6.17 4.725 7.98 5.32 9.12 6.6L12 9.8l2.88-3.2c1.14-1.281 2.95-1.875 4.746-1.333 3.104.934 4.323 4.438 1.567 7.523C18.716 16.65 12 21 12 21z"/>
                    </svg>
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Glamour Gaze</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Chic Mini Dress</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$3.40</span>
                    <span className="text-lg  line-through text-gray-400">$5.00</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/7.jpg' className="w-full h-full object-cover"></img>
                  </div>
                  <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Urban Chic</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Striped Bodycon Dress</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$2.10</span>
                    <span className="text-lg  line-through text-gray-400">$3.00</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/8.jpg' className="w-full h-full object-cover"></img>
                  </div>
                  <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Glamour Gaze</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Beige Dress</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$3.20</span>
                    <span className="text-lg  line-through text-gray-400">$4.00</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/9.jpg' className="w-full h-full object-cover"></img>
                  </div>
                  <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Urban Chic</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Mauve Top</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$2.80</span>
                    <span className="text-lg  line-through text-gray-400">$3.50</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/10.jpg' className="w-full h-full object-cover"></img>
                  </div>
                   <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Glamour Gaze</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Red Bodysuit</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$3.60</span>
                    <span className="text-lg  line-through text-gray-400">$4.50</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/11.jpg' className="w-full h-full object-cover"></img>
                  </div>
                   <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Glamour Gaze</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Red Bodysuit</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$3.60</span>
                    <span className="text-lg  line-through text-gray-400">$4.50</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/12.jpg' className="w-full h-full object-cover"></img>
                  </div>
                   <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Glamour Gaze</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Red Bodysuit</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$3.60</span>
                    <span className="text-lg  line-through text-gray-400">$4.50</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <img src='https://themes.pixelstrap.com/multikart/assets/images/fashion-1/product/13.jpg' className="w-full h-full object-cover"></img>
                  </div>
                   <button className="absolute top-3 p-1 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart color='orange' />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium text-gray-800 flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span>4.5</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className='flex items-center justify-between'>
                  <p className="text-2xl text-gray-800 mb-1 font-medium">Glamour Gaze</p>
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-4 h-4 rounded-full bg-amber-200 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-700 border border-gray-200"></div>
                    <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-200"></div>
                    <span className="text-xs text-gray-500 ml-1">+2</span>
                  </div>
                  </div>
                  <h3 className=" text-gray-500 mb-2 text-base">Red Bodysuit</h3>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl  text-gray-800">$3.60</span>
                    <span className="text-lg  line-through text-gray-400">$4.50</span>
                    <span className="text-lg  text-orange-500">5% Off</span>
                  </div>
                  <p className="text-lg text-gray-600 flex items-center gap-1">
                    <span className=" text-sm text-orange-500"><BadgePercent/></span>
                    Limited Time Offer: 5% off
                  </p>
                </div>
              </div>

             
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
