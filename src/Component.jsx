import React, { use } from 'react'
import useFetch from './useFetch'
import './App.css'


function Component() {
    const { data, err, isLoading } = useFetch('https://api.escuelajs.co/api/v1/products')

  return (
     <div className='' id='container'>
    <h1 className='text-center text-2xl'>
      Data From API
    </h1>
    {isLoading ? <p className='text-center text-2xl'>Loading...</p> :null}
    {err? <p>there is an error, details:-{JSON.stringify(err)}</p> :null}
    <ul className='flex relative'>
     <div className='gap-4 flex flex-8 flex-wrap justify-center items-center relative'>
      {data.map(item => (
        <li key={item.id}>
          <div className='border-2 h-70 w-60 flex-column pt-4 pl-4'>
            <img className='h-50 mb-4' src={item.images} alt="item immage" />
          <p className='w-55 text-sm'>{item.title}</p>
          </div>
          
        </li>
      ) )}
      </div> 
    </ul>
  </div>
  )
}

export default Component