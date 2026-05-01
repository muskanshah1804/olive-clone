export default function Hero() {
    return (
      <div className="text-center mt-24 px-4">
        <h1 className="text-5xl md:text-7xl font-semibold text-[#1f3d2b] leading-tight tracking-tight">
          The Safest Way to <br /> Shop for Groceries
        </h1>
  
        <p className="mt-6 text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients
          from Your Family’s Diet and Get Expert-Backed Food Insights
        </p>
  
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="bg-[#1f3d2b] text-white px-8 py-3 rounded-full hover:bg-[#163020] hover:scale-105 transition-all duration-300">
            Download for iOS
          </button>
  
          <button className="border border-gray-300 px-8 py-3 rounded-full hover:bg-gray-100 transition-all duration-300">
            Join the Olive Community →
          </button>
        </div>
      </div>
    );
  }