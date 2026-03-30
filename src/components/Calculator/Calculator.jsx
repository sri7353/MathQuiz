import { useState } from "react";

export default function Calculator() {
  const [exp, setExp] = useState("");

  const handleClick = (val) => {
    setExp(exp + val);
  };

  const clear = () => setExp("");

  const calculate = () => {
    try {
      setExp(eval(exp).toString());
    } catch {
      setExp("Error");
    }
  };

  return (
    <div className="bg-gray-900 p-4 rounded-xl">
      <h3 className="mb-2 text-white">Calculator</h3>

      <input
        className="w-full p-3 mb-3 text-black rounded text-right"
        value={exp}
        readOnly
      />

      <div className="grid grid-cols-4 gap-2">
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","C","+"].map((btn) => (
          <button
            key={btn}
            onClick={() =>
              btn === "C" ? clear() : handleClick(btn)
            }
            className="bg-gray-700 text-white p-3 rounded hover:bg-gray-600"
          >
            {btn}
          </button>
        ))}

        <button
          onClick={calculate}
          className="col-span-4 bg-green-500 p-3 rounded"
        >
          =
        </button>
      </div>
    </div>
  );
}