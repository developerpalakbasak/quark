import Link from "next/link";
import Typewriter from "./Typewriter";

const Hero = () => {
  return (
    <div className=" max-w-5xl mx-auto">
      <div className="flex flex-col gap-8 justify-center items-center pt-40 sm:pt-30 px-4 md:px-8">
        <div>
          <h1 className="text-4xl md:text-6xl text-center ">
            Let's Deploy your
            <br />
            <Typewriter
              quotes={["NextJS", "React", "Vue", "Svelte"]}
              className="text-white"
            />{" "}
            App
          </h1>
        </div>

        <span>
          <Link
            href="/login"
            className="text-slate-200 
          border border-zinc-600 rounded xl:px-4 xl:py-2 transition-colors duration-200
          px-6 py-3 text-sm font-semibold
          shadow-[0_0_3px_#52525c] 
          hover:shadow-[0_0_20px_#52525c]  
          
          "
          >
            Start Deploying
          </Link>
        </span>
        <div className="text-center text-base text-gray-400">
          <p>
            Developed by{" "}
            <Link
              href="https://developerpalakbasak.vercel.app"
              className="underline hover:text-slate-300"
            >
              Developerpalakbasak
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
