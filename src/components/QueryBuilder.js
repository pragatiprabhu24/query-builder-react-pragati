import React, { useState } from "react";
import ConditionGroup from "./ConditionGroup";

function QueryBuilder() {
  const [query, setQuery] = useState({
    logic: "AND",
    conditions: [{ field: "", operator: "", value: "" }],
  });

  const [submittedQuery, setSubmittedQuery] = useState(null);
  const [isDirty, setIsDirty] = useState(false);

  const handleGroupChange = (updated) => {
    setQuery(updated);
    setIsDirty(true);
  };

  const handleSubmit = () => {
    setSubmittedQuery(query);
    setIsDirty(false);
  };

  return (
    <>
      <div className="p-4 sm:p-5 max-w-5xl mx-auto pb-28">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center text-white">
          Query Builder
        </h2>

        <ConditionGroup group={query} onChange={handleGroupChange} setIsDirty={setIsDirty} />

        <div className="flex justify-center mt-3">
          <button
            onClick={handleSubmit}
            className={`text-lg sm:text-xl font-bold text-white px-3 sm:px-4 py-2 sm:py-3 rounded transition-all
              ${isDirty ? "animate-blink-fast text-black" : "bg-green-700 hover:bg-green-600"} w-full sm:w-auto`}
          >
            Click here to generate Query
          </button>
        </div>

        <div className="mt-4">
          {submittedQuery ? (
            <pre className="bg-[#222222] text-white p-3 rounded text-sm overflow-x-auto">
              {JSON.stringify(submittedQuery, null, 2)}
            </pre>
          ) : (
            <p className="bg-[#222222] text-gray-300 text-center p-3 rounded text-sm sm:text-md font-semibold flex items-center justify-center gap-2">
               Start building your query to see results here!
            </p>
          )}
        </div>
      </div>


      <div className="fixed bottom-0 w-full text-center text-black text-sm sm:text-lg font-bold py-2">
        <span className="bg-gray-200 px-2 py-1 rounded"> Developed by Pragati</span>
      </div>
    </>
  );
}

export default QueryBuilder;
