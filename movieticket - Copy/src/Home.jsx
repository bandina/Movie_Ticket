import React, { useEffect, useState } from 'react';
import Display from './Component/Display';
import Search from './Component/Search';
import Navbar from './Component/Navbar';

export default function Home({ user, setUser }) {
  const [data, setData] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/discover/movie?api_key=9a19307e8c31449d131d2f19f7c01672&page=1")
      .then((res) => res.json())
      .then((data) => setData(data.results))
      .catch((err) => console.error(err));
  }, []);

  function SearchData(e) {
    e.preventDefault();
    console.log("Search query:", query);
  }

  return (
    <div>
       <Navbar user={user} setUser={setUser} />
       <div className="p-6">
      {/* Pass user and setUser to Navbar */}
     

      <h1 className="text-2xl font-bold mb-4 text-center">Movies Data</h1>

      <form 
        onSubmit={SearchData} 
        className="flex items-center justify-center mb-6"
      >
        <input 
          type="text"  
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          placeholder="Search movie by title..."
          className="border border-gray-300 rounded-l px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>

      {query ? (
        (data.filter((item) => item.title.toLowerCase() === query.toLowerCase()).length === 0) ? (
          <h1 className="text-center text-red-600 font-semibold">No Data Found</h1>
        ) : (
          (data.filter(item => item.title.toLowerCase() === query.toLowerCase()))
            .map((item) => <Search key={item.id} data={item} />)
        )
      ) : (
        <Display data={data} />
      )}
    </div>
    </div>
    
  );
}
