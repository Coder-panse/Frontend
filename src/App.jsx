import { useState } from 'react'
import Navbar from './component/Navbar'
import Collection from './component/Collection'
import Sidebar from './component/Sidebar'
import MainSection from './component/Mainsection'
import Footer from './component/Footer'


function App() {
  

  return (
    <>
      <Navbar/>
      <Collection/>
      <Sidebar/>
      {/* <MainSection/> */}
      <Footer/>
    </>
  )
}

export default App
