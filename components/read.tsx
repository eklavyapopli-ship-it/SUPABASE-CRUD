"use client"
import react from "react";
import { useState, useEffect } from "react";
import { Supabase } from "@/uitls/supabaseConnect";

export default function Read() {
  const [data, setData] = useState<any[] | null>(null);

  async function fetchData() {
    const { data, error } = await Supabase.from("posts").select("*");
 
    if (error) {
      console.error("Error fetching data:", error);
      return;
    }
    setData(data);

  }

async function deleteData(id:number){
await Supabase.from("posts").delete().eq("id",id)
}
  useEffect(() => {
    fetchData();

  }, []);

  return (
    <div>
      <h2>Posts</h2>
      {data ? (
        data.map((post) => (
          <div key={post.id}>
            <p className="text-white text-4xl">{post.title}</p>
           <div className="bg-red-600 w-20"> <button onClick={()=>deleteData(post.id)} className="p-2"> Delete</button></div>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
