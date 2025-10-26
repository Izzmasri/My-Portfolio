import Image from "next/image";
import bg from "../../../../public/background/about.jpg";
import AboutDetails from "@/components/about";

export const metadata = {
  title: "About",
};

export default function Home() {
  return (
    <>
      {/* Background Image */}
      <Image
        src={bg}
        priority
        sizes="100vw"
        alt="About page background image"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
      />

      {/* Hero Section (Name + Title) */}
      <section className="w-full flex flex-col items-center justify-center text-center pt-32 sm:pt-40 md:pt-48">
        <h1
          className="font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl 
          text-accent tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] animate-pop-up"
        >
          IZZEDDIN MASRI
        </h1>
        <p
          className="mt-3 sm:mt-4 text-sm sm:text-xl md:text-2xl text-white/80 
          tracking-[0.3em] uppercase font-light animate-fade-in"
        >
          Software Engineer
        </p>
      </section>

      {/* About Section (directly below name) */}
      <section className="mt-8 sm:mt-10 w-full flex flex-col items-center">
        <AboutDetails />
      </section>
    </>
  );
}
