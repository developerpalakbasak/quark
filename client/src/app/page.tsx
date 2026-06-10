
import Header from "@/components/Home/Header";
import Hero from "@/components/Home/Hero";
import Stars from "@/components/Home/Stars";

export default function Home() {


  return (
    <>
      <div
        id="hero"
        className="bg-[radial-gradient(50%_50%_at_50%_100%,rgba(138,138,138,0.3)_0%,transparent_100%)] h-screen overflow-hidden relative "
      >
        <Stars />

        <Header />

        <Hero />
      </div>
    </>
  );
}
