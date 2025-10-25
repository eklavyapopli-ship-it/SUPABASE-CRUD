
"use client"
import React from 'react'
import { Supabase } from '@/uitls/supabaseConnect'
import { useState } from 'react'
const Create = () => {
const [text, setText] = useState<string>("")
async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
try {
    await Supabase.from("posts").insert([{title:text}]);
    alert("sent")
} catch (error) {
    alert(error)
}
}
  return (
   <main className='flex place-content-center place-items-center border flex-1 h-screen'>
    <div>
<form action="" className='flex flex-col' onSubmit={(e)=>{handleSubmit(e)}}>
    <div className='border p-5 rounded-md w-80'><input type="text" name="" id="" value={text} placeholder='enter data' className='' onChange={(e)=>setText(e.target.value)}/></div>
    <div className=' w-80 mt-10 rounded-md bg-red-500 flex place-content-center'>
        <button type='submit'>submit</button>
        </div>
    
    </form>
    
    </div>
   </main>
  )
}

export default Create