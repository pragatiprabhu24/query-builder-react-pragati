import React from "react";
import { fields, operators } from "../data/fieldOptions";

function Condition({ condition, onChange, onRemove }) {
  const handleFieldChange = (e) => {
    const field = e.target.value;
    onChange({ ...condition, field, value: "" });
  };

  const handleOperatorChange = (e) => {
    onChange({ ...condition, operator: e.target.value });
  };

  const handleValueChange = (e) => {
    onChange({ ...condition, value: e.target.value });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end border p-4 rounded-md shadow-sm mb-4 bg-[#0B1D51]">
      
      <div className="flex flex-col">
        <label className="text-sm sm:text-md font-medium text-gray-50 mb-1">Field</label>
        <select
          value={condition.field}
          onChange={handleFieldChange}
          className="border border-gray-300 bg-white text-gray-800 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="">Select Field</option>
          {Object.keys(fields).map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

    
      <div className="flex flex-col">
        <label className="text-sm sm:text-md font-medium text-gray-50 mb-1">Operator</label>
        <select
          value={condition.operator}
          onChange={handleOperatorChange}
          className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="">Select Operator</option>
          {operators.map((op) => (
            <option key={op} value={op}>
              {op}
            </option>
          ))}
        </select>
      </div>

   
      <div className="flex flex-col">
        <label className="text-sm sm:text-md font-medium text-gray-50 mb-1">Value</label>
        <select
          value={condition.value}
          onChange={handleValueChange}
          className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="">Select Value</option>
          {condition.field &&
            fields[condition.field]?.map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
        </select>
      </div>


      <div className="flex justify-start sm:justify-end mt-2 sm:mt-0">
        <button
          onClick={onRemove}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition w-full sm:w-auto"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default Condition;
