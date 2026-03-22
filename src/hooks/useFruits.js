import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export function useFruits() {
  const queryClient = useQueryClient();

  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  // FETCH
  const {
    data: fruits = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["fruits"],
    queryFn: async () => {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();

      return data.map((item) => ({
        id: item.id,
        name: item.name,
      }));
    },
  });

  // ADD
  const addMutation = useMutation({
    mutationFn: async (newFruit) => {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFruit),
      });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["fruits"], (old = []) => [
        ...old,
        { id: data.id || Date.now(), name: data.name },
      ]);
    },
  });

  const addFruit = () => {
    if (inputValue.trim() === "") return;
    addMutation.mutate({ name: inputValue });
    setInputValue("");
  };

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      return id;
    },
    onSuccess: (id) => {
      queryClient.setQueryData(["fruits"], (old = []) =>
        old.filter((fruit) => fruit.id !== id),
      );
    },
  });

  const deleteFruit = (id) => {
    deleteMutation.mutate(id);
  };

  // UPDATE
  const updateMutation = useMutation({
    mutationFn: async ({ id, name }) => {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name }),
      });
      return { id, name };
    },
    onSuccess: ({ id, name }) => {
      queryClient.setQueryData(["fruits"], (old = []) =>
        old.map((fruit) => (fruit.id === id ? { ...fruit, name } : fruit)),
      );
    },
  });

  const startEditing = (fruit) => {
    setEditingId(fruit.id);
    setEditValue(fruit.name);
  };

  const updateEdit = () => {
    if (editValue.trim() === "") return;

    updateMutation.mutate({ id: editingId, name: editValue });

    setEditingId(null);
    setEditValue("");
  };

  // FILTER + SEARCH
  const filteredFruits = useMemo(() => {
    return fruits.filter((fruit) => {
      const matchesFilter =
        filterType === "short"
          ? fruit.name.length <= 5
          : filterType === "long"
            ? fruit.name.length > 5
            : true;

      const matchesSearch = fruit.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [fruits, filterType, searchTerm]);

  return {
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
  };
}
