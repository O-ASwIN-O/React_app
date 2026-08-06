import MovieCard from "../components/MovieCard";
import '../css/Home.css';
import {useState,useEffect} from "react";
import {searchMovies,getPopularMovies} from "../services/api.js";
function Home()
{
    const [movies,setMovies]=useState([]);
    const [SearchQuery,setSearchQuery]=useState("");
    const [error,setError]=useState(null);
    const [loading,setLoading]=useState(true);
    useEffect(()=>{
        const loadPopularMovies = async ()=> {
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            }
            catch(err){
                console.log(err)
                setError("Failed to load Movies...")
            }
            finally{
                setLoading(false)
            }
        }
        loadPopularMovies()
    },[])

    const handleSearch=async (e) =>{
        e.preventDefault()
        if(!SearchQuery.trim())
            return
        if(loading)
        setLoading(true)
        try{
            const searchResults=await searchMovies(SearchQuery)
            setMovies(searchResults)
            setError(null)

        }
        catch(err){
            console.log(err)
            setError("Failed to Search Movies...")

        }
        finally{
            setLoading(false)
        }
    }

    return(<div className="home">
        <form className="search-form" onSubmit={handleSearch}>
            <input onChange={(e)=> setSearchQuery(e.target.value)} value={SearchQuery} type="text" placeholder="Search for Movies...." className="search-input"/>
            <button type="submit" className="search-btn">Search</button>
        </form>

        {error && <div className="error-message">{error}</div>}



        {loading ? <div className="loading">Loading....</div> : <div className="movies-grid">
            {movies.map((movie) => (movie.title.toLowerCase().includes(SearchQuery.toLowerCase()) && <MovieCard movie={movie} key={movie.id}/>))}
        </div>}

        
    </div>);
}

export default Home;