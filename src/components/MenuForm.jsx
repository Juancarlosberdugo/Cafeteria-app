import { useState, useContext } from "react";
import { MenuContext } from "../context/MenuContext";

export const MenuForm = () => {
  const { addProduct } = useContext(MenuContext);
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("Desayuno");
  const [precio, setPrecio] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !precio || Number(precio) <= 0) {
      setValidationError("Por favor, ingrese un nombre válido y un precio mayor a 0.");
      return;
    }
    setValidationError("");
    addProduct({
      nombre: nombre.trim(),
      categoria,
      precio: parseFloat(precio),
    });
    setNombre("");
    setPrecio("");
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="card-title mb-0">Registrar Nuevo Producto</h5>
      </div>
      <div className="card-body">
        {validationError && <div className="alert alert-danger py-2">{validationError}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nombre del Producto</label>
            <input
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Café Americano"
            />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Categoría</label>
              <select
                className="form-select"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              >
                <option value="Desayuno">Desayuno</option>
                <option value="Almuerzo">Almuerzo</option>
                <option value="Bebida">Bebida</option>
                <option value="Postre">Postre</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Precio ($)</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                placeholder="Ej. 4500"
              />
            </div>
          </div>
          <button type="submit" className="btn btn-success w-100">
            Agregar al Menú
          </button>
        </form>
      </div>
    </div>
  );
};