import AccountHeader from "@/components/Account/Header";
import ProjectHeader from "@/components/Account/ProjectHeader";


interface LayoutProps {
  children: React.ReactNode;
  params: {
    username: string;
    projectname: string;
  };
}

export default async function Layout({ children, params }: LayoutProps) {
  const { username, projectname } = await params;

  return (
    <div className="min-h-screen">


      {/* Client Navbar */}
      <ProjectHeader
          username={username}
          projectname={projectname}
        />

      <div className="max-w-6xl w-full mx-auto px-4 ">
        {children}
      </div>
    </div>
  );
}