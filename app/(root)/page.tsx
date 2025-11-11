import MyTasks from "@/components/my-tasks";
import OverdueTasks from "@/components/overdue-tasks";
import ProjectOverview from "@/components/project-overview";
import SectionCards from "@/components/section-cards";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Home = () => {
  return (
    <div className="p-8 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="scroll-m-20 text-2xl font-extrabold tracking-tight text-balance">
            Welcome back, User
          </h1>
          <p className="text-muted-foreground ">
            Here's what's happening with your projects today.
          </p>
        </div>

        <Button variant="outline" size="sm">
          <Plus /> New Project
        </Button>
      </div>

      <SectionCards />

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <ProjectOverview />
        <MyTasks />
      </div>
    </div>
  );
};

export default Home;
