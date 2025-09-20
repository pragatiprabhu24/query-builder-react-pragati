import React from "react";
import Condition from "./Condition";

function ConditionGroup({ group, onChange, onRemove, setIsDirty }) {
  const handleConditionChange = (index, updatedCondition) => {
    const updatedConditions = [...group.conditions];
    updatedConditions[index] = updatedCondition;
    onChange({ ...group, conditions: updatedConditions });
    setIsDirty?.(true);
  };

  const handleRemoveCondition = (index) => {
    const updatedConditions = group.conditions.filter((_, i) => i !== index);
    onChange({ ...group, conditions: updatedConditions });
    setIsDirty?.(true);
  };

  const handleAddCondition = () => {
    onChange({
      ...group,
      conditions: [...group.conditions, { field: "", operator: "", value: "" }],
    });
    setIsDirty?.(true);
  };

  const handleAddGroup = () => {
    onChange({
      ...group,
      conditions: [
        ...group.conditions,
        { logic: "AND", conditions: [{ field: "", operator: "", value: "" }] },
      ],
    });
    setIsDirty?.(true);
  };

  const handleLogicChange = (e) => {
    onChange({ ...group, logic: e.target.value });
    setIsDirty?.(true);
  };

  return (
    <div className="border border-gray-200 rounded-lg shadow-md mb-6">
   
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 py-3 border-b rounded-t-lg gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label className="font-medium text-lg text-gray-50">Logic:</label>
          <select
            value={group.logic}
            onChange={handleLogicChange}
            className="border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="AND">AND</option>
            <option value="OR">OR</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <button
            onClick={handleAddCondition}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded transition"
          >
            + Add Condition
          </button>
          <button
            onClick={handleAddGroup}
            className="bg-purple-600 hover:bg-purple-700 text-white px-3 sm:px-4 py-2 rounded transition"
          >
            + Add Group
          </button>
          {onRemove && (
            <button
              onClick={onRemove}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded transition"
            >
              Remove Group
            </button>
          )}
        </div>
      </div>

   
      <div className="p-4 space-y-4">
        {group.conditions.map((cond, index) =>
          cond.conditions ? (
            <ConditionGroup
              key={index}
              group={cond}
              onChange={(updated) => handleConditionChange(index, updated)}
              onRemove={() => handleRemoveCondition(index)}
              setIsDirty={setIsDirty}
            />
          ) : (
            <Condition
              key={index}
              condition={cond}
              onChange={(updated) => handleConditionChange(index, updated)}
              onRemove={() => handleRemoveCondition(index)}
            />
          )
        )}
      </div>
    </div>
  );
}

export default ConditionGroup;
