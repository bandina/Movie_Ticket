import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Ticket() {
  const location = useLocation()
  let navigate = useNavigate()
  const movie = location.state?.movie

  console.log(movie);

  let [time_S, SetTime] = useState(null);
  let [Quality_S, SetQuality] = useState(null);
  let [seats_S, SetSeats] = useState(null);

  let timings = ["10AM", "2PM", "6PM"]
  let Quality = ["Execulisve", "Non-Execulisive"]
  let seats = ["A1", "A2", "A3", "B1", "B2", "B3", "B4"]

  let original_price = movie.vote_count
  let price = (Quality_S === "Execulisve") ? original_price + 50 : original_price

  return (
    <div className="flex flex-col md:flex-row gap-10 p-6">
      {/* Movie Card */}
      <div className="border border-gray-300 p-4 w-52 rounded-lg shadow-md">
        <h1 className="text-lg font-bold">{movie.title}</h1>
        <img 
          src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} 
          alt={movie.title} 
          className="w-full rounded my-2"
        />
        <h2 className="text-sm text-gray-600">Price : {movie.vote_count}</h2>
      </div>

      {/* Booking Section */}
      <div className="flex-1">
        <h1 className="text-xl font-bold mb-4">Ticket Booking</h1>

        {/* Show Timings */}
        <p className="font-semibold">Shows:</p>
        {timings.map((time) => (
          <button
            key={time}
            onClick={() => SetTime(time)}
            className={`px-4 py-2 rounded m-2 
              ${time_S === time ? "bg-red-600 text-white" : "bg-green-600 text-yellow-200"}`}
          >
            {time}
          </button>
        ))}

        {/* Quality */}
        <p className="font-semibold mt-4">Quality:</p>
        {Quality.map((q) => (
          <button
            key={q}
            onClick={() => SetQuality(q)}
            className={`px-4 py-2 rounded m-2 
              ${Quality_S === q ? "bg-red-600 text-white" : "bg-green-600 text-yellow-200"}`}
          >
            {q}
          </button>
        ))}

        {/* Seats */}
        <p className="font-semibold mt-4">Seats:</p>
        {seats.map((s) => (
          <button
            key={s}
            onClick={() => SetSeats(s)}
            className={`px-4 py-2 rounded m-2 
              ${seats_S === s ? "bg-red-600 text-white" : "bg-green-600 text-yellow-200"}`}
          >
            {s}
          </button>
        ))}

        {/* Booking Confirmation */}
        {seats_S && Quality_S && time_S && (
          <div className="mt-6 text-gray-800 text-base">
            You have booked Seat No: <span className="font-bold">{seats_S}</span>, 
            Quality: <span className="font-bold">{Quality_S}</span>, 
            Show Time: <span className="font-bold">{time_S}</span>
            <br />
            Total Price: <span className="font-bold">{price}</span>
            <br /><br />
            <button 
              onClick={() => navigate("/home")} 
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Home
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
