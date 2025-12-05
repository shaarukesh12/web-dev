import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Footer from './Footer'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="md:pl-64 lg:pl-72 flex flex-col flex-1 w-full min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="content-main pt-[48px] sm:pt-[56px] px-2 sm:px-3 md:px-4 lg:px-5 xl:px-6 pb-2 sm:pb-3 md:pb-4 lg:pb-5 xl:pb-6 flex-1 w-full max-w-full overflow-x-hidden">
          <Outlet />
        </main>
        
        <Footer />
      </div>
    </div>
  )
}