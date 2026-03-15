export default function AuthTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0b0f1a] to-[#111827] relative overflow-hidden">

      {/* subtle grid background */}
     <div className="absolute inset-0 
        bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),
        linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]
        bg-[length:40px_40px]" />

      {/* blue glow */}
      <div className="absolute w-[600px] h-[600px] bg-blue-600 opacity-20 blur-[120px] rounded-full right-0 top-0"/>

      {/* auth card */}
     <div className="relative z-10 w-full max-w-md bg-[#1f2937] border border-white/10 rounded-2xl p-8 shadow-2xl">
        {children}
      </div>
      

    </div>
  );
}