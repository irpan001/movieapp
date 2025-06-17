import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { routes } from "./routes";
import { Favouritepage } from './components/pages/favouritepage';

function App() {
  return (
    <MainLayout>
      <Routes>
        {routes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
        <Route path="/favorites" element={<Favouritepage />} />
      </Routes>
    </MainLayout>
  );
}

export default App;
