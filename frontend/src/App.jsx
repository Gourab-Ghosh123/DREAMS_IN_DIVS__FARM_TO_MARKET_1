/*import React, { useRef } from 'react'
import { Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Navbar from './components/navigation/Navbar'
import FullScreenNav from './components/navigation/FullScreenNav'

const App = () => {

  const stairParentRef = useRef(null)

  return(
    <div className='text-black'> 

       <Navbar /> 
      <FullScreenNav />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/projects' element={<Projects />} />
      </Routes> 
    </div>
  )
}

export default App; */

import React, { useRef } from 'react'
import { Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import CropDashboard from './pages/CropDashboard'
import CropDetails from './pages/CropDetails'
import SupplyChainView from './pages/SupplyChainView'
import QRScanner from './pages/QRScanner'
import Navbar from './components/navigation/Navbar'
import FullScreenNav from './components/navigation/FullScreenNav'
import { CropProvider } from './context/CropContext'

const App = () => {

  const stairParentRef = useRef(null)

  return(
    <CropProvider>
      <div className='text-black'> 
        <Navbar /> 
        <FullScreenNav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/agence' element={<Agence />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/crop-dashboard' element={<CropDashboard />} />
          <Route path='/crop-details/:id' element={<CropDetails />} />
          <Route path='/supply-chain' element={<SupplyChainView />} />
          <Route path='/scan-qr' element={<QRScanner />} />
        </Routes> 
      </div>
    </CropProvider>
  )
}

export default App;