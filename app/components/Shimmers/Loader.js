

const Loader = () => (
  <div className="fixed inset-0 w-full h-full flex flex-col items-center justify-center bg-white z-50 space-y-4">
    <div className="w-25 h-25 border-4 border-blue-500 border-dashed rounded-full animate-spin" />
    <p className="text-gray-600 text-sm tracking-wide">Loading profile...</p>
  </div>
);


export default Loader;