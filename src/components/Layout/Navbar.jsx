import React from "react";

const categories = ["All", "UI", "UX", "Bug", "Enhancement", "Feature"];

function Navbar({ category, setCategory, openRoadmap, openAdd,readmapcounts }) {
 
    console.log(openRoadmap)
  return (
    <div className="lg:col-span-1 space-y-6">
      <div className="bg-gray-800 rounded-xl p-6 text-white">
        <h1 className="text-xl font-bold mb-1">Frontend Mentor</h1>
        <p className="text-sm opacity-50">Feedback Board</p>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-md">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button

                onClick={() => setCategory(cat)}
              className={`p-4 cursor-pointer py-2 rounded-lg text-sm font-semibold transition-all ${category === cat ?"bg-blue-600 text-white" : "bg-blue-50 text-blue-500 hover:bg-blue-100" }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-green-800">Roadmap</h2>
          <button onClick={openRoadmap} className="text-blue-600 text-sm font-semibold hover:underline">
            View
          </button>
        </div>
        <div className=" space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400"></div>
              <span className="text-gray-600 text-sm"> Planned</span>
            </div>
            <span className="font-bold text-gray-600">{readmapcounts.planned}</span>
          </div>

          <div className=" flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-400"></div>
              <span className="text-gray-600">In-Progress</span>
            </div>
            <span className="font-bold text-gray-600">{readmapcounts.inProgress}</span>
          </div>
          <div className=" flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
              <span className="text-gray-600">Live</span>
            </div>
            <span className="font-bold text-gray-600">{readmapcounts.live}</span>
          </div>
        </div>

        <div className="mt-4">
          <button onClick={openAdd} className="w-full bg-purple-600 hover:bg-purple-700 text-white cursor-pointer px-4 py-2 rounded-lg font-semibold text-sm transition-all">
            + Add Feedback
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
