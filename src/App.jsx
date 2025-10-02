import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Recorder from './components/Recorder'

const App = () => {
  return (
    <div className='min-h-screen bg-cream '>
      <Navbar />
      <Hero />
      <Recorder />

    </div>
    
  )
}

export default App