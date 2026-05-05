export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a1f17]">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-emerald-500/30 animate-spin" />
        <div className="absolute inset-2 rounded-full border-2 border-t-emerald-500 animate-spin" 
          style={{ animationDirection: 'reverse', animationDuration: '0.5s' }} 
        />
      </div>
    </div>
  )
}