import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");
  const [gradiant, setGradiant] = useState([]);

  const getHexCodeColor = () => {
    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexCode = int.toString(16);
    const colorHex = hexCode.padStart(6, "0");
    return `#${colorHex}`;
  };

  const generateGradiant = () => {
    const colors = [];
    for (let i = 0; i < num; i++) {
      const color1 = getHexCodeColor();
      const color2 = getHexCodeColor();
      const degree = Math.floor(Math.random() * 360);
      const degreeString = `${degree}deg`;
      if (type === "linear") {
        colors.push({
          gradiant: `linear-gradient(${degreeString},${color1},${color2})`,
          css: `background: linear-gradient(${degreeString}, ${color1}, ${color2});`,
        });
      } else {
        colors.push({
          gradiant: `radial-gradient(circle,${color1},${color2})`,
          css: `background: radial-gradient(circle, ${color1}, ${color2});`,
        });
      }
    }
    console.log(colors);
    setGradiant(colors);
  };

  const onCopy = (css) => {
    navigator.clipboard.writeText(css);
    toast.success("coppied successfully");
  };

  useEffect(() => {
    generateGradiant();
  }, [num, type]);

  return (
    <div className="min-h-screen bg-gray-200 py-12">
      <div className="w-9/12 mx-auto space-y-8">
        <div className="flex justify-between">
          <h1 className=" text-3xl font-bold">
            Gradient generator - {num} {type}
          </h1>
          <div className="flex gap-4">
            <input
              value={num}
              className="border border-slate-300 bg-white rounded-lg w-[100px] px-2 "
              placeholder="12"
              onChange={(e) => setNum(Number(e.target.value))}
            />
            <select
              value={type}
              className="boarder border-slate-300 bg-white rounded-b-xs w-[100px] p-2"
              onChange={(e) => setType(e.target.value)}
            >
              <option value={"linear"}>Linear</option>
              <option value={"radial"}>Radial</option>
            </select>
            <button
              className="bg-purple-800 border-purple-700 px-2 py-1 rounded-lg font-semibold text-white cursor-pointer"
              onClick={generateGradiant}
            >
              Genrate
            </button>
          </div>
        </div>

        <div className=" grid grid-cols-4 gap-4  ">
          {gradiant.map((item, index) => (
            <div
              className="h-[180px] rounded-xl relative "
              key={index}
              style={{ background: item.gradiant }}
            >
              <button
                className="bg-black/75 hover:bg-black text-white rounded absolute bottom-3 right-2 px-2 py-1 cursor-pointer"
                onClick={() => onCopy(item.css)}
              >
                copy
              </button>
            </div>
          ))}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
