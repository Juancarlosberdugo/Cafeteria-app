const BASE_URL = "https://6a795472674f43f4db111e48.mockapi.io/menu";

export const getMenuItems = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Error HTTP " + response.status + ": No se pudo consultar el menú.");
  return await response.json();
};

export const createMenuItem = async (item) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!response.ok) throw new Error("Error HTTP " + response.status + ": No se pudo registrar el producto.");
  return await response.json();
};

export const deleteMenuItem = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Error HTTP " + response.status + ": No se pudo eliminar el producto.");
  return await response.json();
};