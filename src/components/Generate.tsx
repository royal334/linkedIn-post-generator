"use client"
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "react-hot-toast";
import { ClipboardCopy } from "lucide-react";
import axios from 'axios'

const tones = ['Professional', 'Storytelling', 'Motivational', 'Educational', 'Short & Punchy'];
function Generate() {
     const { register, handleSubmit, formState:{errors},  } = useForm();
     const [selectedTone, setSelectedTone] = useState(tones[0]);
     const [loading, setLoading] = useState(false);
     const [ result, setResult ] = useState("")

     const copyToClipboard = async (text:string) => {
          if(!text) return
          try{
               if(navigator.clipboard && navigator.clipboard.writeText){
                    await navigator.clipboard.writeText(text);
                    toast.success("Copied to clipboard!")
               }
          }
          catch(err){
               toast.error('Failed to copy to clipboard.')
          }
     }


     const Onsubmit = async (data:any) =>{
          setResult('')
          setLoading(true)
          try{          
               const res = await axios.post('/api/generate-post', {
               topic: data.topic,
               selectedTone
          });

          setResult(res.data);
          toast.success("Post generated successfully!")
     }
          catch(err){
               toast.error("Something went wrong! Please try again.")
          }
          finally{
               setLoading(false)
          }
     }

  return (
     <>
     <div>
     <Toaster position="top-right"/></div>
     <div className='container mx-auto flex flex-col  p-6 gap-4'>
          <form onSubmit={handleSubmit(Onsubmit)}>
               <textarea 
                    id="topic"
                    className='w-full h-48 p-4 rounded-2xl focus:outline-none border border-gray-500' placeholder='Enter your post topic here...'
                    {...register("topic",{ required: { value: true, message: "Topic is required" } })}
               >
               </textarea>
               {errors.topic && <p className="text-red-500 text-sm my-1">{errors.topic.message as string}</p>}
               <button type="submit" disabled={loading} aria-busy={loading} className='bg-[#0077B5] text-white rounded-2xl py-3 font-bold w-full hover:bg-[#005582] cursor-pointer disabled:opacity-50'>{loading ? "Generating..." : "Generate Post"}</button>
          </form>
          <div className="my-6 pb-4">
               <h2 className="text-2xl font-bold">Select Tone</h2>
               <div className="flex gap-2 my-2 flex-wrap md:justify-between">
                    {tones.map((tone) => (
                         <button key={tone} onClick={() => setSelectedTone(tone)} className={`rounded-xl py-2 px-2 md:px-4  cursor-pointer font-semibold text-sm hover:scale-105 ${selectedTone === tone ? 'bg-[#0077B5] text-white' : 'bg-gray-200 text-gray-800'}`}>
                              {tone}
                         </button>
                    ))}
               </div>
          </div>
          {result && <div className="w-full p-4 border rounded-md bg-gray-50 whitespace-pre-wrap" >
               <div className="flex justify-between items-center my-2">
                    <h2>Generated Post:</h2>
                    <ClipboardCopy className="cursor-pointer" onClick={() => copyToClipboard(result)} aria-label="Copy generated post" />
               </div>
               <p>{result}</p>
          </div>}
     </div>
     </>
  )
}

export default Generate

