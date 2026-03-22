import React from "react";

const FruitItem = React.memo(function FruitItem({
  fruit,
  onDelete,
  onEdit,
  editingId,
  editValue,
  setEditValue,
  onUpdate,
}) {
  return (
    <li>
      {editingId === fruit.id ? (
        <>
          <input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
          />
          <button onClick={onUpdate}>Update</button>
        </>
      ) : (
        <>
          {fruit.name}
          <button onClick={() => onEdit(fruit)}>Edit</button>
        </>
      )}

      <button onClick={() => onDelete(fruit.id)}>Delete</button>
    </li>
  );
});

export default FruitItem;
