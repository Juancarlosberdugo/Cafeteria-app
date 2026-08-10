import { createContext, useState, useEffect } from "react";
import { getMenuItems, createMenuItem, deleteMenuItem } from "../services/api";

export const MenuContext = createContext();

export const MenuProvider = ({ children }) => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const showAlert = (message, type = "success") => {
    setFeedback({ message, type });
    setTimeout(() => setFeedback(null), 3500);
  };

  const fetchMenu = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMenuItems();
      setMenu(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (product) => {
    setError(null);
    try {
      const newItem = await createMenuItem(product);
      setMenu((prev) => [...prev, newItem]);
      showAlert("Producto registrado exitosamente en el menú.");
    } catch (err) {
      setError(err.message);
    }
  };

  const removeProduct = async (id) => {
    setError(null);
    try {
      await deleteMenuItem(id);
      setMenu((prev) => prev.filter((item) => item.id !== id));
      showAlert("Producto eliminado correctamente.", "warning");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <MenuContext.Provider
      value={{
        menu,
        loading,
        error,
        feedback,
        fetchMenu,
        addProduct,
        removeProduct,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};