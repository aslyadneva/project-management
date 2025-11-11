import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemTitle,
} from "./ui/item";

import Link from "next/link";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Item asChild variant="outline">
      <Link href={`/projects/${project.title}`}>
        <ItemContent>
          <ItemTitle>{project.title}</ItemTitle>
          <ItemDescription>{project.description}</ItemDescription>
          <Badge>{project.status}</Badge>
        </ItemContent>

        <ItemFooter className="flex-col">
          <div className="flex self-stretch justify-between">
            <div className="text-muted-foreground text-xs">Progress</div>
            <div className="text-muted-foreground text-xs">
              {project.progress}%
            </div>
          </div>
          <Progress value={project.progress} className="w-full" />
        </ItemFooter>
      </Link>
    </Item>
  );
};

export default ProjectCard;
