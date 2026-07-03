import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import NotFound from './Pages/NotFound'
import PwaInstallButton from './Components/PwaInstallButton'
import SavedPage from './Pages/SavedPage'
import SettingsPage from './Pages/SettingsPage'
import PinterestPage from './Pages/PinterestPage'
import DribbblePage from './Pages/DribbblePage'
import HomePage from './Pages/HomePage'

const App = () => {
  return (
    <BrowserRouter>
      <PwaInstallButton />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/pinterest' element={<PinterestPage />} />
        <Route path='/dribbble' element={<DribbblePage />} />
        <Route path='/saved' element={<SavedPage />} />
        <Route path='/settings' element={<SettingsPage />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App