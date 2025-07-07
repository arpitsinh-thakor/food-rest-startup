export default function TrackOrderLayout({ children }) {
  return (
    <div className="flex flex-col items-center justify-center 
      bg-gradient-to-r from-[#ff9a56] to-[#ffb366] 
      min-h-screen px-4 py-6">
      {children}
    </div>
  );
}