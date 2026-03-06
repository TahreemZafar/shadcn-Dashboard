"use client";

import { LogOut, Moon, Settings, Sun, User } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "../ui/button";
import { useTheme } from "next-themes";
import { SidebarTrigger } from "../ui/sidebar";


const Navbar = () => {

  const { theme, setTheme } = useTheme();

  return (
    <nav className=" px-4 py-3 mb-4 flex items-center justify-between sticky top-0 bg-background z-10  ">
      {/* Left side */}

      <SidebarTrigger />

      {/* Right side */}
      <div className=" flex items-center gap-4 ">
        <Link href="/">Dashboard</Link>
        
        {/* theme menu */}

        <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className=" rounded-none border border-gray-500/70 " >
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className=" rounded-none border-gray-500/70 " >
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

        {/* user menu */}
       

        <DropdownMenu>
  <DropdownMenuTrigger asChild>

    <Avatar className=" border border-black/80 size-10 " >
    <AvatarImage src="https://i.pinimg.com/originals/fa/d5/e7/fad5e79954583ad50ccb3f16ee64f66d.jpg" />
    <AvatarFallback>CN</AvatarFallback>
   </Avatar>

  </DropdownMenuTrigger>
  <DropdownMenuContent sideOffset={10} >
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>

      <DropdownMenuSeparator />

      <DropdownMenuItem>
        <User className=" h-6 w-6 mr-2 " />
         <span className="  ">Profile</span>
      </DropdownMenuItem>

      <DropdownMenuItem>
        <Settings size="8" className=" h-6 w-6 mr-2 " />
         <span className=" ">Settings</span>
      </DropdownMenuItem>

      <DropdownMenuItem variant="destructive" >
        <LogOut className=" h-6 w-6 mr-2 " />
         <span className="  ">Logout</span>
      </DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>

      </div>
    </nav>
  );
};

export default Navbar;
