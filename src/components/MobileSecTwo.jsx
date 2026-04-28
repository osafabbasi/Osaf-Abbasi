import React from 'react'

function MobileSecTwo({ myPic, flipaclip, photoshop, ibis, vsCode }) {
    return (
        <>

            <div className='min-h-96 w-full sm:hidden block'>
                <div className='min-h-86 w-full flex-row'>
                    <div className='h-full w-full p-4 '>
                        <div className='h-[38%] w-full '>
                            <h1 className='cool-text text-xl font-bold '>I am Muhammad Osaf Abbasi</h1>
                        </div>
                        <div className='h-1/2 w-full  overflow-hidden'>
                            <p className='text-[11px] tall-text tracking-wider  text-[#F3E9DC]'> a passionate 2D Digital Artist and Frontend Developer who enjoys creating engaging and creative digital experiences. I love bringing ideas to life through my artwork, animation, and interactive design. Currently based in Karachi.    </p>
                        </div>
                    </div>
                    <div className='h-full w-full pt-2 '>
                        <div className='h-48 w-1/2  rounded-full overflow-hidden ml-[20%] '>
                            <img src={`${myPic}`} alt="Mypic" className='object-cover object-top rounded-full h-full w-full ' />
                        </div>
                        <div className='h-1/2 w-full p-2  overflow-hidden'>
                            <div className='text-sm mt-4'>
                                <p className='cool-text text-xl'>EXPERIENCE</p>
                                <br />
                                <div className=' flex flex-col  justify-evenly'>
                                    <span><p className='cool-text'>    <i class="ri-shining-fill cool-text"></i> 10/2025 – 2/2026<br /><span className='text-[#e0ac6c] font-bold tracking-wider'>Artex Digital — 2D Digital Artist Intern</span></p></span> <br />
                                    <p className='text-sm tracking-wide leading-4 text-[#ecdbc6]'>Completed a professional internship as a 2D Digital Artist, contributed in many digital illustration and character artwork for studio projects. Completed <span className='text-[#fdc887] font-bold text-md'> 400+ </span> Digital Illustrations ,
                                        Responsibilities included character illustration, visual refinement, and supporting the art team in production-ready assets while maintaining consistency with the studio’s visual style.
                                        Gained hands-on experience working in a collaborative production environment, meeting deadlines, and following professional art pipelines.</p>
                                </div>
                                <div className=' flex  flex-col mt-8 justify-evenly'>
                                    <span><p className='cool-text'>    <i class="ri-shining-fill cool-text"></i>  7/2025 – Present <br /><span className='text-[#e0ac6c] font-bold tracking-wider'>Freelance 2D Digital Artist</span></p></span> <br />
                                    <p className='text-sm tracking-wide leading-4 text-[#ecdbc6]'>Working as an independent 2D artist creating character-based animations and illustrations for clients.
                                        Projects included idle breathing style character animations, focusing on subtle motion, natural posing, and clean looping animation suitable for games and digital media.
                                        Worked directly with clients to understand visual requirements, adapt to different art styles, and deliver polished animation assets.</p>
                                </div>

                            </div>

                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}

export default MobileSecTwo