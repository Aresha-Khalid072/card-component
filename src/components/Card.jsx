import React from 'react'

const Card = (props) => {

    console.log(props)
  return (
        <div className="flex justify-center items-center bg-gray-100 py-4">
      <div className="w-72 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">


        <div className="relative h-44">
          <img
            src={props.img}
            alt="mountain"
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3 left-3 bg-black/40 text-white text-xs font-medium px-3 py-1 rounded-full">
            {props.scenary}
          </span>
        </div>

       
        <div className="p-4">
          <h2 className="text-base font-semibold text-gray-900 mb-1">Mountain Peaks</h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">
            A stunning view of alpine landscapes where the sky meets the stone.
          </p>
          <button className="text-sm font-medium text-gray-700 hover:text-black flex items-center gap-1">
           { props.button}
          </button>
        </div>

      </div>
    </div>
  )
}

export default Card
