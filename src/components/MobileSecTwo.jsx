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
                            <img src={`${myPic}`} alt="Mypic"  className='object-cover object-top rounded-full h-full w-full '/>
                        </div>
                        <div className='h-1/2 w-full p-2  overflow-hidden'>
                       <p className='text-sm'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ratione sapiente similique nisi nulla, tempora sint a eaque ipsa id laudantium cum quisquam accusamus tempore reprehenderit reiciendis quam culpa quidem itaque?
                       </p>

                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}

export default MobileSecTwo