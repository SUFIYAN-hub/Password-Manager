import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'> 
    <div className="mycontainer justify-between flex items-center px-4 py-5 h-14">
    <div className="logo font-bold">
        <span className='text-green-700'>&lt;</span>
        Pass
        <span className='text-green-700'>OP/&gt;</span>
    </div>
      {/* <ul>
        <li className='flex  gap-4'> 
            <a className="hover:font-bold" href="/">Home</a>
            <a className="hover:font-bold" href="/">About</a>
            <a className="hover:font-bold" href="/">Contact</a>
        </li>
      </ul> */}
      <button className='my-5 rounded-md flex justify-center items-center'>
        <img className='invert p-5  w-20' src="/Icons/github.svg" alt="Github" />
        <span className='font-bold'>Github</span>
      </button>
      </div>
    </nav>
  )
}

export default Navbar
