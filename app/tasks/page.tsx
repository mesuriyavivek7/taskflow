"use client";
import { useEffect, useState } from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
}

export default function TaskPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("")

  const load = async () => {
    const res = await fetch("/api/tasks");
    setTasks(await res.json());
  };

  const add = async () => {
    await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title, description }),
    });
    setTitle("");
    setDescription("");
    load();

  };

  console.log(title)

  const toggle = async (id: number, completed: boolean) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify({ completed: !completed }),
    });
    load();
  };

  const remove = async (id: number) => {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold">Your Tasks</h1>

      <div className="flex items-start mt-4 gap-2">
       <div className="flex flex-1 flex-col gap-2">
         <input
            className="border p-2 flex-1"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea 
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
          className="border p-2 resize-none"
          placeholder="Enter Description"
          >
          </textarea>
       </div>

        <button className="bg-green-600 text-white px-4 p-2 rounded" onClick={add}>
          Add
        </button>
      </div>

      <ul className="mt-6 space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="p-3 bg-white shadow rounded flex justify-between">
           <div className="flex flex-col">
             <span className={task.completed ? " text-green-500" : "text-black"}>
              {task.title}
              </span>
              <p className="text-sm text-black">{task.description}</p>
           </div>

            <div className="flex gap-2">
              <button
                className="bg-yellow-500 px-3 py-1 text-white rounded"
                onClick={() => toggle(task.id, task.completed)}
              >
                Toggle
              </button>

           <AlertDialog>
            <AlertDialogTrigger
            className="text-white bg-red-500 px-3 py-1 rounded cursor-pointer"
            >Delete</AlertDialogTrigger>
            <AlertDialogContent>
            <AlertDialogHeader>
                   <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                   <AlertDialogDescription>
                     This action cannot be undone. This will permanently delete your task.
                   </AlertDialogDescription>
                 </AlertDialogHeader>
                 <AlertDialogFooter>
                   <AlertDialogCancel>Cancel</AlertDialogCancel>
                   <AlertDialogAction
                   onClick={()=>remove(task.id)}
                   >Continue</AlertDialogAction>
                 </AlertDialogFooter>
               </AlertDialogContent>
             </AlertDialog>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
