"use client";

import { useState } from "react";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { ScrollArea } from "../ui/scroll-area";
import { Button } from "../ui/button";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "../ui/calendar";

const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);
  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">Todo List</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild className=" rounded-none mb-1 " >
          <Button className="w-full py-5 ">
            <CalendarIcon />
            {date ? format(date, "PPP") : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-auto">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>

      <ScrollArea className=" max-h-80 mt-3 overflow-y-auto ">
        <div className=" flex flex-col gap-4 ">
          <Card className="rounded-none  border-zinc-700 p-4 ">
            <div className=" flex items-center gap-4  ">
              <Checkbox id="item1" />
              <label
                htmlFor="item1"
                className=" text-sm text-muted-foreground font-medium "
              >
                Design new dashboard for Yt{" "}
              </label>
            </div>
          </Card>
          <Card className="rounded-none  border-zinc-700 p-4 ">
            <div className=" flex items-center gap-4  ">
              <Checkbox id="item1" checked />
              <label
                htmlFor="item1"
                className=" text-sm text-muted-foreground font-medium "
              >
                Design new dashboard for Yt{" "}
              </label>
            </div>
          </Card>
          <Card className="rounded-none  border-zinc-700 p-4 ">
            <div className=" flex items-center gap-4  ">
              <Checkbox id="item1" />
              <label
                htmlFor="item1"
                className=" text-sm text-muted-foreground font-medium "
              >
                Design new dashboard for Yt{" "}
              </label>
            </div>
          </Card>
          <Card className="rounded-none  border-zinc-700 p-4 ">
            <div className=" flex items-center gap-4  ">
              <Checkbox id="item1" checked />
              <label
                htmlFor="item1"
                className=" text-sm text-muted-foreground font-medium "
              >
                Design new dashboard for Yt{" "}
              </label>
            </div>
          </Card>
          <Card className="rounded-none  border-zinc-700 p-4 ">
            <div className=" flex items-center gap-4  ">
              <Checkbox id="item1" checked />
              <label
                htmlFor="item1"
                className=" text-sm text-muted-foreground font-medium "
              >
                Design new dashboard for Yt{" "}
              </label>
            </div>
          </Card>
          <Card className="rounded-none  border-zinc-700 p-4 ">
            <div className=" flex items-center gap-4  ">
              <Checkbox id="item1" />
              <label
                htmlFor="item1"
                className=" text-sm text-muted-foreground font-medium "
              >
                Design new dashboard for Yt{" "}
              </label>
            </div>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
