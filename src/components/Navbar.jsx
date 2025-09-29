import React from 'react'

const Navbar = () => {
  return (
    <nav className='w-full flex pt-8 pl-10 pr-10 font-nav font-bold'>
        <ul className='flex w-full justify-between '>
            <li><a href="#" className=''>jamloop/</a></li>
            <li><a href="#" className='text-blurple mr-25 hover:text-black transition'>ABOUT</a></li>
            <li><a href="#" className='hover:text-blurple transition'>START RECORDING</a></li>
        </ul>
    </nav>

  )
}

export default Navbar