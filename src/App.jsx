import React, { useState } from 'react'
import Hero from './components/Hero'
import Sectwo from './components/Sectwo'
import Slider from './components/Slider'
import Navbar from './components/Navbar'
import ArtGallery from './components/ArtGallery'
import {
  characterArt,
  PixelArts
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

   {/* first art section */}
   <section id='CharacterArt'>
    <ArtGallery
        title="Character Arts"
        subtitle="My character illustrations"
        artworks={characterArt}
         onViewerChange={setViewerOpen}
        
      />
      </section>
      {/* second art section */}
      <section id='PixelArt'>
        <ArtGallery
        title="Pixel Arts"
        subtitle="My Pixel Art Illustrations"
        artworks={PixelArts}
         onViewerChange={setViewerOpen}
        
      />
      </section>
    </>
  )
}

export default App
