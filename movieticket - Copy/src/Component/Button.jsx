import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Button({movie}) {
  let navigate = useNavigate();

  function HandleButton() {
    console.log("data found", movie)
    navigate("/ticket", { state: { movie } })
  }

  return (
    <div>
      <button 
        onClick={HandleButton} 
        className="bg-blue-600 text-white px-4 py-2 rounded mt-2 hover:bg-blue-700 transition"
      >
        Book Ticket
      </button>
    </div>
  )
}
