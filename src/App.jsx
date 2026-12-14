import React, { useState } from 'react'
import Hero from './components/Hero'
import Sectwo from './components/Sectwo'
import Slider from './components/Slider'
import Navbar from './components/Navbar'
import ArtGallery from './components/ArtGallery'
import {
  characterArt,
  bookCovers
} from './data/ArtData'

function App() {

  const [viewerOpen, setViewerOpen] = useState(false);

  return (
    <>
     {!viewerOpen && <Navbar />}
   <Hero />
   <Slider sliderText={['CREATIVE FRONT END DEVELOPER','CREATIVE Digital Artist/Illustrator']}/>
    <Sectwo /> 
   <Slider sliderText={['MY PREVIOUS WORKS','MY PREVIOUS WORKS']}/>
    <ArtGallery
        title="Character Art"
        subtitle="My character illustrations"
        artworks={characterArt}
         onViewerChange={setViewerOpen}
        
      />
       
    </>
  )
}

export default App
