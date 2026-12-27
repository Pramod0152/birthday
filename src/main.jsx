import {lazy,Suspense} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Navigate,Route,Routes} from 'react-router-dom'
import App from './App'
import Gallery from './pages/Gallery'
import './index.css'
const ManageGallery=lazy(()=>import('./pages/admin/ManageGallery'))
const ManageConfig=lazy(()=>import('./pages/admin/ManageConfig'))
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<App/>}/>
        <Route path="/gallery" element={<main className="paper min-h-screen"><Gallery/></main>}/>
        <Route path="/admin/gallery" element={<ManageGallery/>}/>
        <Route path="/admin/config" element={<ManageConfig/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </Suspense>
  </BrowserRouter>
)
