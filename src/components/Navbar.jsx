export default function Navbar() {
    return (
      <div className="flex justify-between items-center px-8 md:px-16 py-5">
        <h1 className="text-2xl font-bold text-green-900">Olive</h1>
  
        <div className="hidden md:flex gap-8 text-gray-600 text-sm">
          <p className="hover:text-black cursor-pointer">Solutions</p>
          <p className="hover:text-black cursor-pointer">Features</p>
          <p className="hover:text-black cursor-pointer">Pricing</p>
          <p className="hover:text-black cursor-pointer">Blog</p>
          <p className="hover:text-black cursor-pointer">Restaurants</p>
          <p className="hover:text-black cursor-pointer">Food</p>
        </div>
  
        <div className="flex items-center gap-6">
          <p className="hidden md:block text-sm">Sign in</p>
          <button className="bg-green-900 text-white px-5 py-2 rounded-full hover:scale-105 transition">
            Get Olive
          </button>
        </div>
      </div>
    );
  }