import { Routes,Route } from 'react-router-dom';
import { useEffect, useState } from 'react'
import Searchbar from './components/Searchbar'
import Content from './components/Content'
import Navbar from './components/Navbar';
import Favorites from './components/Favorites';

function App() {
  const [movies,setMovies] = useState([]);
  const [loading,setLoading]=useState(false);


  return (
    <>
   
   <Navbar/>
   <Routes >
    <Route path="/" element={
      
      <><Searchbar setMovies={setMovies} setLoading={setLoading}/>
    <Content movies={movies} loading={loading}/>
    </>
    } />
    <Route path="/favorites" element={<Favorites />} />
   </Routes>
   
    
    </>
  )
}

export default App
