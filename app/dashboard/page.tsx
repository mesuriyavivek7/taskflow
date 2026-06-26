"use client"

import { useEffect, useState } from "react";

interface stats {
  total: number,
  pending: number,
  completed: number
}

export default function Dashboard() {
    const [stats,setStats] = useState<stats>({
        total:0,
        pending:0,
        completed:0
    })
    const loadStats = async () =>{
        const res = await fetch('/api/tasks/state', {
            method: "GET",
        })
        setStats(await res.json())
    } 

    useEffect(()=>{
       loadStats()
    },[])
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to TaskFlow</p>

        <div className="flex items-center gap-2">
             <span>Total: {stats.total}</span>
             <span>Completed: {stats.completed}</span>
             <span>Pending: {stats.pending}</span>
        </div>
      </div>
    );
  }
  