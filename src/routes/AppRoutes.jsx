import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import ProductosPage from '../features/producto/pages/ProductosPage.jsx'
import ProductoDetallePage from '../features/producto/pages/ProductoDetallePage.jsx'
import UsuariosPage from '../features/usuarios/pages/UsuariosPage.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<ProductosPage />} />
        <Route path="productos" element={<ProductosPage />} />
        <Route path="producto/:id" element={<ProductoDetallePage />} />
        <Route path="usuarios" element={<UsuariosPage />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
