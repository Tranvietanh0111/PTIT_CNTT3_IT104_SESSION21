import React from "react";

export default function Ex8() {
  return (
    <div>
      <div className="flex justify-start gap-2">
        <button className="bg-blue-500 text-white rounded p-2">01</button>
        <button className="bg-blue-500 text-white rounded p-2">02</button>
        <button className="bg-blue-500 text-white rounded p-2">03</button>
      </div>
      <hr />
      <div className="flex justify-end gap-2">
        <button className="bg-blue-500 text-white rounded p-2">01</button>
        <button className="bg-blue-500 text-white rounded p-2">02</button>
        <button className="bg-blue-500 text-white rounded p-2">03</button>
      </div>
      <hr />
      <div className="flex justify-center gap-2">
        <button className="bg-blue-500 text-white rounded p-2">01</button>
        <button className="bg-blue-500 text-white rounded p-2">02</button>
        <button className="bg-blue-500 text-white rounded p-2">03</button>
      </div>
      <hr />
      <div className="flex justify-between gap-2">
        <button className="bg-blue-500 text-white rounded p-2">01</button>
        <button className="bg-blue-500 text-white rounded p-2">02</button>
        <button className="bg-blue-500 text-white rounded p-2">03</button>
      </div>
      <hr />
      <div className="flex justify-around gap-2">
        <button className="bg-blue-500 text-white rounded p-2">01</button>
        <button className="bg-blue-500 text-white rounded p-2">02</button>
        <button className="bg-blue-500 text-white rounded p-2">03</button>
      </div>
      <hr />
      <div className="flex justify-evenly gap-2">
        <button className="bg-blue-500 text-white rounded p-2">01</button>
        <button className="bg-blue-500 text-white rounded p-2">02</button>
        <button className="bg-blue-500 text-white rounded p-2">03</button>
      </div>
    </div>
  )
}