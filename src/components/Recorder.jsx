import React, {useState, useRef} from 'react'



const Recorder = () => {

  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]); // audio consistst of array

  const startRecording = async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                sampleRate: 44100
            } 
        });
        mediaRecorderRef.current = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorderRef.current.ondataavailable = (event) => {
            audioChunksRef.current.push(event.data);
        };

        mediaRecorderRef.current.onstop = () => {
            const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm;codecs=opus"});
            setAudioURL(URL.createObjectURL(audioBlob));
            setIsRecording(false);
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

  }



  return (
    <div className='w-full flex justify-center items-center'>
        <div className='border-4 w-3/4 min-h-[90vh] my-100 flex justify-end'>
            <button onClick={startRecording} disabled={isRecording} className={`rounded border-1 p-2 mb-4 w-fit h-fit ${!isRecording ? 'bg-green-300' : 'bg-gray-400'}`}>Start Recording</button>
            <button onClick={stopRecording} disabled={!isRecording} className={`rounded ${isRecording ? 'bg-red-500' : 'bg-gray-400'} border-1 p-2 w-fit h-fit`}>Stop Recording</button>
            {
                audioURL && <audio src={audioURL} controls/>    
            }
        </div>
    </div>
  )
}

export default Recorder