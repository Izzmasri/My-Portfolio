import Image from "next/image";
import bg from "../../public/background/homepage.jpg";
import Navigation from "@/components/navigation";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center relative">
      <Image
        priority
        sizes="100vw"
        src={bg}
        alt="background-image"
        fill
        className="-z-50 w-full h-full object-cover object-center opacity-50"
      />

      <Navigation />

      {/* Centered circular Welcome text */}
      <div className="flex items-center justify-center h-screen">
        <div className="flex items-center justify-center w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full bg-white/10 border-2 border-white/30 shadow-xl backdrop-blur-md">
          <h1
            className="text-2xl lg:text-4xl text-center font-extrabold sm:text-3xl md:text-3xl 
          text-accent tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] animate-pop-up"
          >
            Welcome <br /> To My Portfolio
          </h1>
        </div>
      </div>
    </main>
  );
}
