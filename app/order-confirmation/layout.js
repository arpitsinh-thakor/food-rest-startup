

export default function OrderConfirmationLayout({ children }) {
  return (
    <div className="flex flex-col w-full items-center justify-center 
        bg-gradient-to-r from-[#ff9a56] to-[#ffb366]
      mx-auto  shadow-lg min-h-screen">
      {children}
    </div>
  );
}