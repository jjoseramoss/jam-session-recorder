import React, {useState} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Recorder from './components/Recorder'

const App = () => {
  const [layers, setLayers] = useState([]);

  const handleRecordingComplete = (newLayer) => {
    // Add the new layer object to the state array
    setLayers(prevLayers => [...prevLayers, newLayer]);
    console.log("New layer recorded and added:", newLayer.name, newLayer.duration);
  };

  return (
    <div className='min-h-screen bg-cream '>
      <Navbar />
      <Hero />

      <h1 className='text-center text-4xl font-hero pt-10'>Your Tracks</h1>

      <div className='flex justify-center p-10 gap-4'>
        {['Lead', 'Rhythm', 'Voice'].map((name) => (
          <Recorder 
            key={name}
            layerName={name}
            onRecordingComplete={handleRecordingComplete}
          />
        ))}
      </div>


      <div className='px-10'>
        <h2 className='text-2xl font-nav font-bold mb-4'>Layer Stack ({layers.length}/3)</h2>
        {layers.map((layer) => {
          <div key={layer.id} className='p-2 mb-2 bg-muted-gray/10 rounded flex justify-between items-center'>
            <span className='font-bold'>{layer.name}: {layer.duration.toFixed(2)}s</span>
  
            <audio src={layer.audioURL} controls className='h-8'/>
          </div>
        })}
        {layers.length === 0 && <p className='text-muted-gray'>Start recording a track!</p>}
      </div>

    </div>
    
  )
}

export default App