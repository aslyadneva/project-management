import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardAction,
  CardContent,
} from "./ui/card";
import ProjectItem from "./project-item";
import { projects } from "../data";
import { ItemGroup } from "./ui/item";

const ProjectOverview = () => {
  return (
    <Card className="h-full">
      <CardHeader className="border-b">
        <CardTitle>Project Overview</CardTitle>
        <CardAction>
          <Button variant="ghost">
            View All <ArrowRight />{" "}
          </Button>
          {/* <Badge variant="outline">
              <IconTrendingUp />
              +12.5%
            </Badge> */}
        </CardAction>
      </CardHeader>
      <CardContent>
        <ItemGroup>
          {projects.map((project) => (
            <ProjectItem key={project.title} project={project} />
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
};

export default ProjectOverview;
