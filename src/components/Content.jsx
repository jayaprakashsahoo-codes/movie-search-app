import React from 'react'
const Content = ({movies,loading}) => {


    const save=(movie)=>{
        console.log("add")
        const favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];
    const alreadyExisted=favorites.some(
        
        (favorite)=>movie.imdbID===favorite.imdbID
    );   
    console.log(alreadyExisted);
     
        if(alreadyExisted) {
            console.log("Already Exited");
            return 
        };
  favorites.push(movie);

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
    }
if (loading) {
    return (
      <div className="flex justify-center items-center p-10">
        <p className="text-gray-500 text-lg animate-pulse">Loading movies...</p>
      </div>
    )
  }

  if (!loading && movies.length === 0) {
    return (
      <div className="flex justify-center items-center p-10">
        <p className="text-gray-500 text-lg">No results found. Try a different search.</p>
      </div>
    )
  }

  return (
        <div 
        className='flex flex-wrap justify-center gap-6 p-6'
        >
      {movies.map((movie) => (
        <div key={movie.imdbID}
        className='w-56 bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-200'
        >
          <img src={movie.Poster} alt={movie.Title}
        className='w-full h-72 object-cover'
        onError={(e) => {
         e.target.src ="https://plus.unsplash.com/premium_photo-1682125311959-a000535c0b19?q=80&w=798&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
                }}
         />
         <div className='p-3 flex flex-col grow'>
           <h2 className='font-semibold text-gray-800 text-sm line-clamp-2'>{movie.Title}</h2>
           <p className='text-gray-500 text-xs mt-1'>{movie.Year}</p>
           <button 
           className='mt-auto pt-3 bg-red-600 text-white text-sm rounded-md py-1.5 hover:bg-red-700 active:bg-red-900 transition-colors'
           onClick={()=>save(movie)}
           >Add to favorite</button>
         </div>
        </div>
      ))}
    </div>
    
  )
}

export default Content