import { Suspense } from "react"
import Banner from "./components/Banner/Banner"
import Bids from "./components/Bids/Bids"
import NavBar from "./components/NavBar/NavBar"


const fetchPromise=fetch("bids.json")
.then(res=>res.json())





function App() {





  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <Suspense fallback={<h1>Data Loaded ......</h1>} >
        <Bids fetchPromise={fetchPromise}></Bids>
      </Suspense>
    </>
  )
}

export default App
