import React, {useState, useRef} from 'react'

import { getAudioDuration } from '../utils/audioUtils';

const Recorder = ( {layerName, onRecordingComplete} ) => {

  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]); // audio consistst of array

  const startRecording = async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            audio: true
        });
        mediaRecorderRef.current = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorderRef.current.ondataavailable = (event) => {
            audioChunksRef.current.push(event.data);
        };

        mediaRecorderRef.current.onstop = async () => {
            const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm;codecs=opus"});
            
            // 1. Create temp URL
            const audioURL = URL.createObjectURL(audioBlob);

            // 2. Calculate the duration and WAIT for it
            const duration = await getAudioDuration(audioBlob);

            // 3. Build final layer object
            const newLayer = {
                id: Date.now(),
                name: layerName,
                audioBlob: audioBlob,
                audioURL: audioURL,
                duration: duration,
            };

            // 4. Send the completed layer object to the parent
            onRecordingComplete(newLayer);
        }

        mediaRecorderRef.current.start();
        setIsRecording(true);
    } catch (err){
        console.error("Error accessing microphone: ", err);
    }
  };

  const stopRecording = () => {

    if ( mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop()); // Stop the media stream
    }
    // Update state to show recording is over
    setIsRecording(false);
  }



  return (
    <div className='p-4 bg-white shadow-lg rounded-xl w-64 flex flex-col items-center border border-gray-100'>
        {/* Layer Name/Type from prop */}
        <h3 className='text-xl font-nav font-bold mb-4 text-near-black'>{layerName}</h3>

        {/* Recording Status / Controls */}
        {isRecording ? (
            <button 
                onClick={stopRecording} 
                className='w-full py-2 bg-red-500 text-white rounded-lg font-bold flex items-center justify-center transition hover:bg-red-600'
            >
                <div className='w-3 h-3 bg-white rounded-full animate-pulse mr-2'></div>
                STOP Recording
            </button>
        ) : (
            <button 
                onClick={startRecording} 
                className='w-full py-2 bg-blurple text-white rounded-lg font-bold transition hover:bg-indigo-600'
            >
                START Record
            </button>
        )}
        
        {/* Helper text for user feedback */}
        <p className='text-sm text-muted-gray mt-3'>
            {isRecording ? 'Capturing audio...' : 'Click to start capturing.'}
        </p>
    </div>
  )
}

export default Recorder