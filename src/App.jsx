import { useContext } from "react";
import { MenuProvider, MenuContext } from "./context/MenuContext";
import { MenuForm } from "./components/MenuForm";
import { MenuList } from "./components/MenuList";

const AppContent = () => {
  const { error, feedback } = useContext(MenuContext);

  return (
    <div className="container py-4">
      <header className="pb-3 mb-4 border-bottom text-center">
        <h1 className="fw-bold text-primary">Sistema de Gestión de Cafetería</h1>
        <p className="lead text-secondary">
          Administración de menú escolar y universitario mediante API REST
        </p>
      </header>

      {error && <div className="alert alert-danger shadow-sm">{error}</div>}
      {feedback && <div className={`alert alert-${feedback.type} shadow-sm`}>{feedback.message}</div>}

      <div className="row">
        <div className="col-lg-5">
          <MenuForm />
        </div>
        <div className="col-lg-7">
          <MenuList />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <MenuProvider>
      <AppContent />
    </MenuProvider>
  );
}