import React from 'react'
import { useEffect,useState } from 'react'
const Searchbar = ({setMovies,setLoading}) => {

const [searchTerm,setSearchTerm]=useState("iron man");
const apikey=import.meta.env.VITE_API_KEY
const URL=`https://www.omdbapi.com/?s=${searchTerm}&apikey=${apikey}`

  const search=async(e)=>{
    e.preventDefault();
    setLoading(true);
    try{
        const response= await fetch(URL);
    const data=await response.json();
    console.log(data.Search);
    
    setMovies(data.Search||[]);
    }
    catch(err){
        console.log(err)
    }
    finally{
        (setLoading(false))
    }
} 
  return (
    
   <div className="max-w-xl mx-auto m-5">
  <form 
  className='flex gap-2'
  onSubmit={search}
  >
    <input
      type="text"
      id="search"
      placeholder="IRON MAN..."
      className="w-full rounded-xl border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
      onChange={(e)=>setSearchTerm(e.target.value)}
    />

    <button 
    type="submit" className="rounded-xl border px-4 py-2 bg-red-700 text-white font-medium hover:bg-red-800 active:bg-red-900 transition-colors"
    
    >
      Search
    </button>
  </form>
</div>
  )
}

export default Searchbar