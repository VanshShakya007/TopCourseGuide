import React from "react";

function Filters({ filterData, category, setCategory }) {

  function filterHandler(title) {
    setCategory(title);
  }

  return (
    <div className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center">
      {filterData.map((data) => {
        return (
          <button  
            onClick={() => filterHandler(data.title)}
            className={`text-lg bg-gray-800 cursor-pointer text-white p-2 m-1 px-5 rounded-sm hover:bg-opacity-50  transition-all duration-300
              ${category === data.title ? "bg-opacity-100 border-white border-2" : "bg-opacity-60"}`} 
            key={data.id}
          >
            {data.title}
          </button>
        );
      })}
    </div>
  );
}

export default Filters;