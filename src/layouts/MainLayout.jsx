import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Drawer from '../shared/Drawer.jsx'
import Header from '../shared/Header.jsx'
import './MainLayout.css'

function MainLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const toggleDrawer = () => setDrawerOpen(prev => !prev)
  const closeDrawer = () => setDrawerOpen(false)

  return (
    <div className="layout">
      <Header onMenuClick={toggleDrawer} />

      <div className="layout__body">
        <Drawer open={drawerOpen} onClose={closeDrawer} />

        {drawerOpen && (
          <div className="layout__overlay" onClick={closeDrawer} />
        )}

        <main className="layout__main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
