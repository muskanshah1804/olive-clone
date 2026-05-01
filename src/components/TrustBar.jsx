export default function TrustBar() {
    return (
      <div className="flex flex-col items-center mt-10">
        <div className="flex -space-x-3">
          <img src="https://i.pravatar.cc/40?img=1" className="rounded-full border-2 border-white" />
          <img src="https://i.pravatar.cc/40?img=2" className="rounded-full border-2 border-white" />
          <img src="https://i.pravatar.cc/40?img=3" className="rounded-full border-2 border-white" />
        </div>
  
        <p className="text-sm text-gray-500 mt-3">
          Trusted by thousands of healthy families
        </p>
      </div>
    );
  }