import './b5.css';

export default function Position() {
  return (
 <div className="relative w-[300px] h-[200px] bg-sky-200 rounded-lg p-4">
    <div className="relative w-[265px] h-[160px] bg-sky-300 p-4">
         <p className="text-sky-800 font-medium">Relative parent</p>
        <div className="absolute bottom-0 left-0 bg-sky-500 text-white font-bold px-4 py-2 rounded-lg">
        Absolute child
      </div>
    </div>
    </div>
  )
}


