

import localFont from "next/font/local";
import ContainerClient from "@/components/features/Container";

const mountainsOfChristmas = localFont({
  src:"./font/mountain_of_christmas/MountainsofChristmas-Regular.ttf",
  variable: "--font-christmas",
  weight:"400 700"
})
const inter = localFont({
  src:"./font/normi/NotoSansSymbols-Regular.ttf",
  variable: "--font-inter",
  weight:"400 500 600 700 800 900"
})
const crazy = localFont({
  src:"./font/mountain_of_christmas/AreYouSerious-Regular.ttf",
  weight:"100 700"
})
const notoSans = localFont({
  src:"./font/normi/NotoSansSymbols-Regular.ttf",
  weight:"400 500 600 700 800 900",
})
export default function MyHome() { 
  return (
    <div className="w-full">
      <div className="z-100">
        {/* SnowParticles removed - replaced with lighter confetti effect if needed */}
        <ContainerClient/>
      </div>
    </div>
  );
}

export {
  mountainsOfChristmas,
  inter,
  crazy,
  notoSans,
}