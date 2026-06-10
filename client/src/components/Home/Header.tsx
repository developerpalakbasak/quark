import Link from "next/link";
import { Github, Menu } from "lucide-react";
import Image from "next/image";

const Header = () => {
  const navItems = [
    { name: "Docs", href: "/docs" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <div className="border-b  border-white/20 bg-zinc-900/10 backdrop-blur-[3px] ">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-5 ">
        <div className="flex space-x-8 items-end">
          <Link href="/" className="flex items-end space-x-1">
            {/* logo here*/}
            <Image
              src="/logo_white.svg"
              width={40}
              height={40}
              alt="Quark Logo"
            />
            <span className="text-2xl pt-1 font-bold">uark</span>
          </Link>

          <div>
            {/* nav here */}
            <nav>
              <ul className="flex space-x-4 ">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-slate-200 hover:text-slate-300 
                    hover:underline transition-colors duration-200"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* login/signup here  */}
        <div className="block">
          <Link
            href="/login"
            className="text-slate-200 
         border border-zinc-600 rounded xl:px-4 xl:py-2 transition-colors duration-200
          px-6 py-3 text-sm font-semibold
          shadow-[0_0_3px_#52525c] 
          hover:shadow-[0_0_20px_#52525c]  
          "
          >
            <Github size={20} className="inline-block mr-2" />
            Login
          </Link>
          {/* <Link
            href="/signup"
            className="ml-4 xl:px-4 xl:py-2 bg-white text-black rounded transition-colors duration-200     
          border border-white shadow-[0_0_3px_#ffffff] 
          hover:shadow-[0_0_8px_#ffffff]    
          px-6 py-3 text-sm font-semibold
          
          "
          >
            Sign Up
          </Link> */}
        </div>

        {/* <div className="sm:hidden cursor-pointer"> */}

        {/* mobile menu here */}
        {/* <Menu className="w-6 h-6 text-slate-200" /> */}

        {/* </div> */}
      </div>
    </div>
  );
};

export default Header;
