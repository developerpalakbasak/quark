import Image from "next/image";
import HeaderIcons from "./HeaderIcons";

const AccountHeader = ({ username }: { username: string }) => {
  return (
    <div
      className="max-w-6xl mx-auto w-full px-4 pt-3 flex flex-col md:flex-row items-center gap-4"
    >
      {/* Left Section */}
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center md:justify-start md:w-auto gap-3">
          <Image
            src="/logo_white.svg"
            width={40}
            height={40}
            alt="Quark Logo"
            className="p-1.5"
          />
          <span className="text-4xl md:text-5xl font-bold">/</span>
          <p className="text-base md:text-xl font-bold text-left">
            {username}'s Projects
          </p>
        </div>

        <HeaderIcons Class="flex" />
      </div>


    </div>
  );
};

export default AccountHeader;
