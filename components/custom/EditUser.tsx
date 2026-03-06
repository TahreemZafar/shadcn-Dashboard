"use client";

import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Controller, Form, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

const formSchema = z.object({
  username: z
    .string()
    .min(2, { message: "Username must be at least 2 characters!" })
    .max(50),
  email: z.email({ message: "Invalid email address!" }),
  phone: z.string().min(10).max(15),
  location: z.string().min(2),
  role: z.enum(["admin", "user"]),
});

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    // handle submit
    console.log("EditUser submit:", data);
  };

const EditUser = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "john.doe",
      email: "john.doe@gmail.com",
      phone: "+1 234 5678",
      location: "New York, NY",
      role: "admin",
    },
  });
  return (
    <SheetContent>
      <SheetHeader>
        <SheetTitle className="mb-4">Edit User</SheetTitle>
        <SheetDescription asChild>
          <form onSubmit={form.handleSubmit(onSubmit)} className=" space-y-8 " >

             <FieldGroup>
              <Controller
                control={form.control}
                name="username"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Username</FieldLabel>
                  
                      <Input {...field} className=" border-stone-500 rounded-none " />
                   
                    <FieldDescription className=" text-blue-500 text-[13.5px] " >
                      This is your public username.
                    </FieldDescription>
                    <FieldError />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="email"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Email</FieldLabel>
                    
                      <Input {...field} className=" border-stone-500 rounded-none " />
                   
                    <FieldDescription className=" text-blue-500 text-[13.5px] " >
                      Only admin can see your email.
                    </FieldDescription>
                    <FieldError />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Phone</FieldLabel>
                
                      <Input {...field} className=" border-stone-500 rounded-none " />
             
                    <FieldDescription className=" text-blue-500 text-[13.5px] " >
                      Only admin can see your phone number.
                    </FieldDescription>
                    <FieldError />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="location"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Location</FieldLabel>
             
                      <Input {...field} className=" border-stone-500 rounded-none " />
               
                    <FieldDescription className=" text-blue-500 text-[13.5px] " >
                      This is the public location.
                    </FieldDescription>
                    <FieldError />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="role"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>Role</FieldLabel>
                    <>
                      <Select {...field}  >
                        <SelectTrigger className=" border-stone-500 rounded-none ">
                          <SelectValue placeholder="Role" />
                        </SelectTrigger >
                        <SelectContent >
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="user">User</SelectItem>
                        </SelectContent>
                      </Select>
                    </>
                    <FieldDescription className=" text-blue-500 text-[13.5px] " >
                      Only verified users can be admin.
                    </FieldDescription>
                    <FieldError />
                  </Field>
                )}
              />
              <Button type="submit" className=" rounded-none py-5 " >Submit</Button>
              </FieldGroup>
        
          </form>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  );
};

export default EditUser;