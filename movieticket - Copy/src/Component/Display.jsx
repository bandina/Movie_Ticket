import React from 'react'
import Button from './Button';

export default function Display({data}) {
  console.log(data);
  return (
    <div>
      <div className="flex flex-wrap gap-5">
        {data.map((movie) => (
          <div 
            key={movie.id} 
            className="border border-gray-300 p-4 w-52 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <img 
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} 
              alt={movie.title} 
              className="w-full rounded"
            />
            <h3 className="text-lg font-semibold mt-2">{movie.title}</h3>
            <p className="text-sm text-gray-600">Release Date: {movie.release_date}</p>
            <p className="text-sm text-gray-600">Price: {movie.vote_count}</p>
            <Button movie={movie} />
          </div>
        ))}
      </div>
    </div>
  )
}
