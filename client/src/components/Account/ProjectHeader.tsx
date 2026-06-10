"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {
    username: string;
    projectname: string;
}

const ProjectHeader = function ({ username, projectname }: Props) {
    const pathname = usePathname();

    const projectNavitems = [
        { name: "Overview", to: `/${username}/${projectname}` },
        { name: "Deployments", to: `/${username}/${projectname}/deployments` },
        { name: "Settings", to: `/${username}/${projectname}/settings` },
    ];

    return (
        <div className="max-w-6xl w-full mx-auto px-4 py-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">

            {/* Left Section */}
            <div className="flex items-center justify-start md:w-auto gap-3">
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


            <div className="text-sm font-bold ml-2 flex justify-evenly">
                {projectNavitems.map((item) => {
                    const isActive =
                        pathname === item.to ||
                        (item.to !== `/${username}/${projectname}` &&
                            pathname.startsWith(item.to));

                    return (
                        <Link
                            key={item.name}
                            href={item.to}
                            className={`px-3 py-1.5 mr-2 rounded transition ${isActive ? "bg-zinc-800" : "hover:bg-zinc-800"
                                }`}
                        >
                            {item.name}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

export default ProjectHeader