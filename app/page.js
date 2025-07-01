'use client'
import { useState } from "react";
import Carousel from "./components/Carousel";
import Feed from "./components/Feed";
import OrderSummaryPopup from './components/OrderSummaryPopup';
import JoinMovement from "./components/fillers/JoinMovement";
import OurValues from "./components/fillers/OurValues";

export default function Home() {

  const [showSummary, setShowSummary] = useState(false);
  
    const showOrderSummary = () => {
      setShowSummary(true);
      setTimeout(() => setShowSummary(false), 2000); 
    };

  return (
    <div  className="flex flex-col gap-5  ">
      <div
        className="flex flex-col items-center justify-center 
        bg-gradient-to-r from-[#ff9a56] to-[#ffb366]"
      >
        <OrderSummaryPopup visible={showSummary} />
        <Carousel />
        <Feed showOrderSummary = {showOrderSummary}/>
        <OurValues />
        <JoinMovement />
      </div>
    </div>
  );
}
