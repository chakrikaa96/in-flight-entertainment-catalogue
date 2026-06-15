const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function fetchItems(category) {
  const endpoint = category ? `/api/items/category/${category}` : "/api/items";
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error("Could not load catalogue items");
  }

  return response.json();
}
