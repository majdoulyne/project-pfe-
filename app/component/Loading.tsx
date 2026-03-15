'use client';

function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      
      <div className="flex flex-col items-center gap-4">
        
        {/* Spinner */}
        <div className="w-10 h-10 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>

        {/* Text */}
        <p className="text-gray-600 text-sm">Loading...</p>

      </div>

    </div>
  );
}

export default Loading;