"use client"
import { Ellipsis, GitBranch } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface ProjectProps {
  username: string;
  name: string;
  lastCommit: string;
  gitRepo: string;
  date: string;
  branch: string;
}

const ProjectCard = ({
  username,
  name,
  lastCommit,
  gitRepo,
  date,
  branch,
}: ProjectProps) => {

  const [menuOpen, setMenuOpen] = useState(false)

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();      // prevent link navigation
    e.stopPropagation();     // stop event bubbling to Link
    console.log("menu clicked");
    setMenuOpen((prev) => !prev)
  };


  return (
    <div className="border cursor-pointer border-gray-600 rounded-md p-4 transition-colors duration-200 relative">
      <Link href={`${username}/${name}`}>
        <div>
          <span className="flex items-center justify-between">
            <p className="text-sm font-bold">{name}</p>
            <button onClick={handleMenuClick} className="cursor-pointer p-0.5 hover:bg-zinc-900 rounded transition-colors duration-200">
              <Ellipsis size={25} />
            </button>
          </span>

          <span>
            <p className="text-sm text-gray-500 truncate">
              {lastCommit}
            </p>
            <p className="text-sm text-gray-500 truncate">
              {gitRepo}
            </p>
          </span>

          <span className="flex items-center gap-1 text-sm text-gray-400">
            <p>{date} on</p>
            <GitBranch size={15} />
            <p>{branch}</p>
          </span>
        </div>
      </Link>

      {menuOpen && <div className="absolute overflow-hidden border border-none top-10 right-5 rounded flex flex-col bg-zinc-900">
        <p className=" px-3 py-0.5 transition hover:bg-zinc-400 text-white font-semibold text-sm ">delete</p>
        <p className=" px-3 py-0.5 transition hover:bg-zinc-400 text-white font-semibold text-sm ">delete</p>
        <p className=" px-3 py-0.5 transition hover:bg-zinc-400 text-white font-semibold text-sm ">delete</p>
       

      </div>}

    </div>
  );
};

export default ProjectCard;