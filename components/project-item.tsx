import { UsersRound, Calendar } from "lucide-react";
import {
  Item,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemFooter,
} from "./ui/item";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

const ProjectItem = ({ project }: { project: Project }) => {
  return (
    <Item>
      <ItemContent>
        <ItemTitle>
          <h2 className="text-lg leading-none font-semibold">
            {project.title}
          </h2>
        </ItemTitle>
        <ItemDescription>{project.description}</ItemDescription>
        <div className="flex gap-2">
          <Badge variant="outline">
            <UsersRound />
            {project.members.length} members
          </Badge>
          <Badge variant="outline">
            <Calendar />
            {project.date}
          </Badge>
        </div>
      </ItemContent>

      <ItemActions>
        <Badge>{project.status}</Badge>
      </ItemActions>
      <ItemFooter className="flex-col">
        <div className="flex self-stretch justify-between">
          <div className="text-muted-foreground text-xs">Progress</div>
          <div className="text-muted-foreground text-xs">
            {project.progress}%
          </div>
        </div>
        <Progress value={project.progress} className="w-full" />
      </ItemFooter>
    </Item>
  );
};

export default ProjectItem;
