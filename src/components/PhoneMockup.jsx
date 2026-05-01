export default function PhoneMockup() {
    return (
        <div className="flex justify-center mt-8 md:mt-10 relative">
  
        {/* soft background blur */}
        <div className="absolute w-[350px] h-[350px] bg-gray-200 opacity-40 blur-[100px] rounded-full"></div>
  
        {/* phone */}
        <div className="relative z-10 w-[260px] md:w-[300px] aspect-[9/19] bg-black rounded-[3rem] p-[6px]">
  
          {/* notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full"></div>
  
          {/* screen */}
          <div className="w-full h-full bg-white rounded-[2.7rem] overflow-hidden flex flex-col">
  
            {/* image */}
            <div className="h-[55%]">
              <img
                src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d"
                alt="food"
                className="w-full h-full object-cover"
              />
            </div>
  
            {/* content */}
            <div className="px-4 pt-2 pb-3 text-left">
              <h3 className="font-semibold text-sm">
                Fig and Olive Crackers
              </h3>
  
              <p className="text-gray-500 text-xs mt-1">
                Expert food insights and safe ingredients.
              </p>
  
              <div className="mt-1 text-yellow-500 text-xs">
                ⭐⭐⭐⭐☆
              </div>
  
              <div className="mt-2 inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                Olive Safe
              </div>
            </div>
  
          </div>
        </div>
      </div>
    );
  }