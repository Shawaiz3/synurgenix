export default function Loading() {
  return (
    <div className="min-h-screen bg-[#002A68] flex items-center justify-center">
      <div className="animate-pulse">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );
}
