import { useContext } from "react";
import { MenuContext } from "../context/MenuContext";

export const MenuList = () => {
  const { menu, loading, removeProduct } = useContext(MenuContext);

  if (loading) {
    return (
      <div className="text-center my-4">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2 text-muted">Cargando menú desde la API...</p>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white">
        <h5 className="card-title mb-0">Listado de Productos Disponible</h5>
      </div>
      <div className="card-body p-0">
        {menu.length === 0 ? (
          <p className="p-3 text-center text-muted mb-0">No hay productos registrados en el menú.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {menu.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td className="fw-bold">{item.nombre}</td>
                    <td>
                      <span className="badge bg-secondary">{item.categoria}</span>
                    </td>
                    <td>${Number(item.precio).toLocaleString()}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => removeProduct(item.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};