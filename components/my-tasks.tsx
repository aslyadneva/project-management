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
import {
  Item,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemFooter,
} from "./ui/item";
import { tasks } from "../data";

const MyTasks = () => {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>My Tasks</CardTitle>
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
        <div className="flex flex-col gap-4">
          {tasks.map((task) => (
            <Item variant="muted" key={task.title}>
              <ItemContent>
                <ItemTitle>{task.title}</ItemTitle>
                <ItemDescription>{task.description}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MyTasks;
