
import AccountHeader from "@/components/Account/Header";
import Projects from "@/components/Account/Projects";
import Statics from "@/components/Account/Statics";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    username: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { username } = await params;

  return (
    <div>

      <AccountHeader username={username} />

      <div className="max-w-6xl w-full mx-auto px-4 py-2 ">
        <input
          type="text"
          placeholder="Search projects..."
          className="w-full md:hidden 
                     border border-gray-300 
                     rounded-md px-4 py-2 
                     focus:outline-none"
        />


        <div className="flex justify-between items-center my-1">
          <p className=" font-bold ml-2">Projects</p>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search projects..."
              className=" hidden  md:block w-full flex-1                     border border-gray-300 
                     rounded-md px-4 py-1 
                     focus:outline-none"
            />
            <Link href={`/${username}/addproject`} className="px-4 py-1 bg-zinc-200 transition hover:bg-zinc-400 text-black font-semibold rounded ">
              Add +</Link>
          </div>


        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mt-3 gap-3">
          <div className="md:col-span-1 lg:col-span-1">
            <Statics />
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <Projects username={username} />
          </div>
        </div>
      </div>
    </div>
  );
}
