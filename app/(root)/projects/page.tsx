import ProjectCard from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { projects } from "@/data";
import { Plus } from "lucide-react";

const Home = () => {
  return (
    <div className="p-8 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="scroll-m-20 text-2xl font-extrabold tracking-tight text-balance">
            Projects
          </h1>
          <p className="text-muted-foreground ">
            Manage and track your projects.
          </p>
        </div>

        <Button variant="outline" size="sm">
          <Plus /> New Project
        </Button>
      </div>

      {/* Project Cards */}
      <div className="flex w-full  gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Home;
