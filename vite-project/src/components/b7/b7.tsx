import './b7.css';

export default function B7() {
  return (
 <div className="grid grid-cols-3 gap-4 p-4">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="bg-[rgb(217,70,239)] text-white text-center rounded-xl py-6"
        >
          0{i + 1}
        </div>
      ))}
    </div>
  )
}
