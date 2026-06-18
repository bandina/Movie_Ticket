import React from 'react'
import Button from './Button';

export default function Search({data}) {
  console.log(data);
  return (
    <div className="border border-gray-300 p-4 w-52 rounded-lg shadow-md hover:shadow-lg transition">
      <h1 className="text-lg font-bold mb-2">{data.title}</h1>
      <img 
        src={`https://image.tmdb.org/t/p/w200${data.poster_path}`} 
        alt={data.title} 
        className="w-full rounded"
      />
      <Button movie={data} />
    </div>
  )
}
