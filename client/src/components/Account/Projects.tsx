import ProjectCard from "./ProjectCard";

const Projects = ({ username }: { username: string }) => {
  const projects = [
    {
      name: "project_1",
      lastCommit: "updated Readme.md",
      gitRepo: "developerpalakbasak/firstproject",
      date: "2024-06-01",
      branch: "main",
    },
    {
      name: "project_2",
      lastCommit: "fixed bug",
      gitRepo: "developerpalakbasak/secondproject",
      date: "2024-06-02",
      branch: "dev",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
      {projects.map((item, index) => (
        <ProjectCard
          key={index}
          username={username}
          name={item.name}
          lastCommit={item.lastCommit}
          gitRepo={item.gitRepo}
          date={item.date}
          branch={item.branch}
        />
      ))}
    </div>
  );
};

export default Projects;