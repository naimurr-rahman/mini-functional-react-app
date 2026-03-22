import { useFruits } from "./hooks/useFruits";
import FruitItem from "./components/FruitItem";

function App() {
  const {
    filteredFruits,
    inputValue,
    setInputValue,
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    addFruit,
    deleteFruit,
    startEditing,
    updateEdit,
    editingId,
    editValue,
    setEditValue,
    isLoading,
    isError,
    error,
  } = useFruits();

  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>Error: {error.message}</h2>;

  return (
    <div>
      <h1>Fruit Manager (React Query)</h1>

      {/* Add */}
      <input
        placeholder="Add fruit..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addFruit}>Add</button>

      {/* Search */}
      <input
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Filter */}
      <div>
        <button onClick={() => setFilterType("all")}>All</button>
        <button onClick={() => setFilterType("short")}>Short</button>
        <button onClick={() => setFilterType("long")}>Long</button>
      </div>

      {/* List */}
      <ul>
        {filteredFruits.map((fruit) => (
          <FruitItem
            key={fruit.id}
            fruit={fruit}
            onDelete={deleteFruit}
            onEdit={startEditing}
            editingId={editingId}
            editValue={editValue}
            setEditValue={setEditValue}
            onUpdate={updateEdit}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
