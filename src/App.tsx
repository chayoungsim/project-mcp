import { Outlet } from "react-router-dom"

import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

function App() {
  return (
    <>
      <p id="accessibility"><a href="#container">본문바로가기기</a></p>
      <Header />
      <div id="container"><Outlet /></div>
      <Footer />
    </>
  )
}

export default App
