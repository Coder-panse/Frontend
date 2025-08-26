import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-white pt-10">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-8 pb-10">
        {/* Logo & Description */}
        <div>
          <div className="flex items-center mb-4">
            <img src="https://themes.pixelstrap.com/multikart/assets/images/logo-white.png" className="w-[150px]" alt="" />
          </div>
          <p className="text-gray-300 text-sm leading-6">
            Discover the latest trends and enjoy seamless shopping with our
            exclusive collections.
          </p>
          <div className="mt-4 text-gray-400 text-sm space-y-2">
            <p>📍 Multikart Demo Store, Demo Store, India 345-659</p>
            <p>📞 Call Us: 123-456-7898</p>
            <p>✉️ Email Us: <a href="mailto:Support@Multikart.Com" className="hover:underline">Support@Multikart.Com</a></p>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold text-lg mb-3 uppercase">Categories</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">Baby Essentials</li>
            <li className="hover:text-white cursor-pointer">Bag Emporium</li>
            <li className="hover:text-white cursor-pointer">Books</li>
            <li className="hover:text-white cursor-pointer">Christmas</li>
            <li className="hover:text-white cursor-pointer">Classic Furnishings</li>
            <li className="hover:text-white cursor-pointer">Crystal Clarity Optics</li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-semibold text-lg mb-3 uppercase">Useful Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Collections</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Blogs</li>
            <li className="hover:text-white cursor-pointer">Offers</li>
            <li className="hover:text-white cursor-pointer">Search</li>
          </ul>
        </div>

        {/* Help Center */}
        <div>
          <h3 className="font-semibold text-lg mb-3 uppercase">Help Center</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">My Account</li>
            <li className="hover:text-white cursor-pointer">My Orders</li>
            <li className="hover:text-white cursor-pointer">Track Order</li>
            <li className="hover:text-white cursor-pointer">Wishlist</li>
            <li className="hover:text-white cursor-pointer">FAQ's</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-lg mb-3 uppercase">Follow Us</h3>
          <p className="text-gray-300 text-sm mb-3">
            Never Miss Anything From Store By Signing Up To Our Newsletter.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email Address"
              className="px-3 py-2 w-full bg-white text-black rounded-l focus:outline-none"
            />
            <button className="bg-orange-500 text-white px-4 rounded-r hover:bg-orange-600">
              Subscribe
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-3 mt-4">
            <a href="#" className="bg-gray-800 hover:bg-orange-500 p-2 rounded">
              <FaFacebookF size={18} />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-orange-500 p-2 rounded">
              <FaTwitter size={18} />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-orange-500 p-2 rounded">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-orange-500 p-2 rounded">
              <FaPinterestP size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-[#181818] py-4 text-center text-gray-400 text-sm">
        © 2024-25 themeforest powered by pixelstrap
      </div>
    </footer>
  );
}
