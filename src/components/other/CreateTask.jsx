import React from 'react'

function CreateTask() {
  return (
    <div className="p-5 bg-[#1C1C1C] mt-7 rounded">
        <form className="flex flex-wrap w-full item-start justify-between">
          <div className="w-1/2">
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
              <input
                className="tetx-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
                type="text"
                name=""
                id=""
                placeholder="make something"
              />
            </div>
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
              <input
                className="tetx-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
                type="date"
                name=""
                id=""
              />
            </div>
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Assign to</h3>
              <input
                className="tetx-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
                type="text"
                name=""
                id=""
                placeholder="employee name"
              />
            </div>
            <div className="w-1/2">
              <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
              <input
                className="tetx-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
                type="text"
                name=""
                id=""
                placeholder="design,dev"
              />
            </div>
          </div>
          <div className="w-2/5 flex flex-col items-start">
            <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
            <textarea
              className="tetx-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
              name=""
              id=""
            ></textarea>
          </div>

          <button className="bg-emerald-500 py-3 px-5 rounded text-sm mt-4 w-full hover:bg-emerald-600">
            Create task
          </button>
        </form>
      </div>
  )
}

export default CreateTask