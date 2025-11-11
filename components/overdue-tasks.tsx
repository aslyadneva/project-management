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

const OverdueTasks = () => {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Overdue Tasks</CardTitle>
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
      <CardContent></CardContent>
    </Card>
  );
};

export default OverdueTasks;
