import React from "react";

export default function Ex5() {
  return (
    <div>
      <h1>Bài 5</h1>
      <div className="w-64 h-64 bg-cyan-200 flex items-center justify-center">
        <div className="relative w-48 h-48 bg-cyan-100 border border-cyan-300">
          <p className="p-2 text-blue-400">Relative parent</p>
          <div className="absolute bottom-0 left-0 bg-blue-500 text-white px-3 py-1 rounded">
            Absolute child
          </div>
        </div>
      </div>
    </div>
  )
}