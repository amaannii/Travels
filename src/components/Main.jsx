import React from 'react'
import img2 from '../assets/img/kashmir (2).png'
import img3 from '../assets/img/manali.png'
import img4 from '../assets/img/delhi.jpg'
import img5 from '../assets/img/rajasthan.png'
import img6 from '../assets/img/r.png'
import img7 from '../assets/img/erasebg-transformed.png'
import bgVideo from '../assets/img/I_need_a_202511081915.mp4';
import { useState } from 'react'


function Main() {

    const [kashmir, setkashmir] = useState(false)
    const [manali, setmanali] = useState(false)
    const [delhi, setdelhi] = useState(false)
    const [rajasthan, setrajasthan] = useState(false)
    const [agra, setagra] = useState(false)

    return (
        <>
            <div className='h-[100vh] w-full bg-black'>
                <div className='h-[70px] w-full z-50  flex items-center justify-between  bg-black fixed'>
                    <div className='w-[50%] flex justify-between items-center h-full '>

                        <div className='w-[200px] flex justify-center h-[70px] mt-4'>

                            <img  src={img7} alt="" />
                        </div>
                        <div className='items-center h-full flex justify-center w-[600px] font-extrabold tracking-widest bg-gradient-to-r from-orange-700 via-orange-900 to-orange-800 text-transparent bg-clip-text '>

                            <ol className='gap-8 text-white font-light text-[15px] flex'>
                                <li>HOME</li>
                                <li>PACKAGES</li>
                                <li>ABOUT US</li>
                                <li>CONTACT US</li>
                            </ol>
                        </div>
                    </div>
                    <div className='h-full w-[50px] justify-center flex items-center '>
                        <img className='h-[30px] w-[30px] mr-40' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAABXElEQVR4nO3YTUrDQBjG8Rehuit6DXWtVzCeQbdeQdDiCbS2WneC4DXUU1QvkEpdqItaN1LlLwMvKNKincnHGzu/VWgn9HnKZCaJSBRFmQJWgRZwC7wyWQ9IxApgHjgDPvi7VAyFv8GDWKD/vBcxMuffq1yg7RvesVDgjgBSNmBY9QJBpGz/ocBLQP5B1S/iroUCxwEFDi0UWPHcyNw5y2IBcOpRoCVW6M3c9RThr4CaWKIlTn6ZTiN9VrAVfsw10XQrjO7SQz0+MjPnoyj6AiwAm8A58AD0gQZQ/zamrp/1dYwbm7iVS8oCLAEHwNOEJfNZQzf0eJxH/X6xyOA1YD/wLvSnAbCX+/4ArOuanpcusJZX+B3gjfyNgN0sg88BHYrXcb+dRfhLynMRVCL0nU9Gmr7ht7Fjy6eA23SsuPcpYIrEAiWTWSzQw47Up0BipEQKbExdIIqiSIrwCUgWthlbqLw4AAAAAElFTkSuQmCC" alt="gender-neutral-user" />

                    </div>
                </div>
                <div className="relative h-[100vh] w-full flex justify-center items-center bg-black overflow-hidden">
                    {/* Background Video */}
                    <video
                        className="absolute top-0 left-0 w-full h-full object-cover z-0"
                        src={bgVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                    />

                    
                     <img  className='z-50 w-[200px]' src={img7} alt="" />
                   
                </div>

                <div className='w-[100%] h-[100vh]  bg-black'>
                    <div className='w-[100%] h-[100vh] flex justify-center items-center'>
                        {kashmir && (
                            <div className=' h-[80vh] absolute  w-[30%] rounded-md gap-3 flex flex-col justify-center items-center'>

                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Accodomation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Food</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Transportation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Activities</p>
                                </div>
                                <div onClick={() => setkashmir(false)} className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[30%] rounded-b-md text-white font-serif font-bold flex items-center justify-center'>
                                    <p className=' text-xs'>CLOSE</p>
                                </div>

                            </div>
                        )}
                        <img onClick={() => setkashmir(true)} className='h-[600px] w-[50%] rounded-xl' src={img2} alt="" />
                    </div>

                </div>
                <div className='w-[100%] h-[100vh] flex justify-center items-center bg-black'>
                    <div className='w-[100%] h-[100vh] flex justify-center items-center'>
                        {manali && (
                            <div className=' h-[80vh] w-[30%] absolute rounded-md gap-3 flex flex-col justify-center items-center'>

                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Accodomation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lgbg-stone-800 h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Food</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Transportation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg-teal-950 h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Activities</p>
                                </div>
                                <div onClick={() => setmanali(false)} className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[30%] rounded-b-md text-white font-serif font-bold flex items-center justify-center'>
                                    <p className=' text-xs'>CLOSE</p>
                                </div>

                            </div>
                        )}
                        <img onClick={() => setmanali(true)} className='h-[600px] w-[50%] rounded-xl' src={img3} alt="" />
                    </div>


                </div>
                <div className='w-[100%] h-[100vh] flex justify-center items-center bg-black'>
                    <div className='w-[100%] h-[100vh] flex justify-center items-center'>
                        {delhi && (
                            <div className='absolute h-[80vh] w-[30%] rounded-md gap-3 flex flex-col justify-center items-center'>

                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Accodomation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Food</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lgbg-red-950 h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Transportation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Activities</p>
                                </div>
                                <div onClick={() => setdelhi(false)} className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[30%] rounded-b-md text-white font-serif font-bold flex items-center justify-center'>
                                    <p className=' text-xs'>CLOSE</p>
                                </div>

                            </div>
                        )} <img onClick={() => setdelhi(true)} className='h-[600px] w-[50%] rounded-xl' src={img4} alt="" />
                    </div>



                </div>
                <div className='w-[100%] h-[100vh] flex justify-center items-center bg-black'>
                    <div className='w-[100%] h-[100vh] flex justify-center items-center'>
                        {rajasthan && (
                            <div className="absolute h-[80vh] w-[30%] w- flex justify-center items-center   z-50">
                                <div className="h-[80vh] w-[100%] rounded-md gap-3 flex flex-col justify-center items-center ">
                                    <div className="bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center">
                                        <p className="ml-6">Accommodation</p>
                                    </div>

                                    <div className="bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center">
                                        <p className="ml-6">Food</p>
                                    </div>

                                    <div className="bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center">
                                        <p className="ml-6">Transportation</p>
                                    </div>

                                    <div className="bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md text-white font-serif font-bold flex items-center">
                                        <p className="ml-6">Activities</p>
                                    </div>

                                    <div
                                        onClick={() => setrajasthan(false)}
                                        className="bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[30%] rounded-b-md text-white font-serif font-bold flex items-center justify-center cursor-pointer"
                                    >
                                        <p className="text-xs">CLOSE</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <img onClick={() => setrajasthan(true)} className='h-[600px] w-[50%] rounded-xl' src={img5} alt="" />
                    </div>


                </div>
                <div className='w-[100%] h-[100vh] flex justify-center items-center bg-black'>
                    <div className='w-[100%] h-[100vh] flex justify-center items-center'>

                        {agra && (
                            <div className='absolute h-[80vh] w-[30%] rounded-md gap-3 flex flex-col justify-center items-center text-white'>

                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md  font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Accodomation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md  font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Food</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md  font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Transportation</p>
                                </div>
                                <div className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[70%] rounded-b-md  font-serif font-bold flex items-center'>

                                    <p className='ml-6'>Activities</p>
                                </div>
                                <div onClick={() => setagra(false)} className='bg-white/20 backdrop-blur-md shadow-lg h-[40px] w-[30%] rounded-b-md font-serif font-bold flex items-center justify-center'>
                                    <p className=' text-xs'>CLOSE</p>
                                </div>

                            </div>
                        )}
                        <img onClick={() => setagra(true)} className='h-[600px] w-[50%] rounded-xl' src={img6} alt="" />
                    </div>


                </div>
                <div className='h-[60vh] w-full bg-black grid grid-cols-3 '>
                    <div className='h-full w-[115%] text-white font-serif flex  flex-col justify-center items-center gap-2'>
                        <p>Phone 1300 303 343</p>
                        <p>weekend@thecompany.com</p>
                        <div className='flex  justify-center items-center'>

                            <img className='h-[30px] w-[30px] ' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAACi0lEQVR4nO2ZsU8UURCHV0ULlBhjZaGSiKU29CRqAMXCoKKJVnbGf8BGE4IJEkMjhTY2xkJRG9QzRG3sCI0XowF7O0EQRcDiPjPhkWyx9+693dndd8n9kpdcsTu/+W53Z+fNRlFLLYUtYA8wAIwBr4F54Cfwzyz5PQe8Au4CZ+ScKAQB20xCz4F1/LUGTAKnJVZUEsQQ8Bk9VYHzRQIcBT6Qn94BXXlDXACWyV8rwJW8noVhiteY2rNjIB5Snh6owJhSWbbuZIW4TDi6mqU6/VZKQt4Xj0zJlrj7gb3APqATOAaMN4jxCziSBkSrxL4HDjj4XXOINe0LcVEJogK0OXq6gIgGfaqUxht7QW4hjz/PFeSTUxUzvZOGRl0hPEFE/S4BpQHU0HGLRzcwYby21qxH7KeNIDpSdrFJFWaHBWIjY/y/QLsNRPYTGqpaPB4refTZQKS30dBHi8f33J9BNnd2GnprqYiyW9TQlA3km5JJpU78Xehpzgay2EQgP2wgWatJkSDr2iCDpvmLr7rTkYRjt9Y9T98NG8hSCpDeSEHAM0/fBVuw+RJBpIfy0VdbsEoZIMB2YFWz/I6WBHJYdfsLnE0R8Ibpn+Kry/JC7E5Y11P49ttA2oE/hF9+V4HdjS7ziyYAmbRCGLO+JgA55QIi9/GXgEGqDSFihucCBhlwBlEYB+UFMu0FYUw7zVQ8FJBl4JA3iDGWhrAWAEgNuJQKImY+EgDIcCaIWAL3SwQZV4GIJXHT4zbTAKmpXYk6n96WCgBZdJ7xZuxU3+QIMgUczBUioVOeVQSZkblzYQAJyfUAT8yY1BdkxUwee6JQxGaSJ4FbUhjqHLMTeAncBk7IOcVn2lJLkY/+A1tlbk1c+pFNAAAAAElFTkSuQmCC" alt="facebook-new" />
                            <img className='h-[30px] w-[30px] ' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAC00lEQVR4nO2ZS2sUQRCAZ13Xi7veXMn+CB9X8UFiBINgFJI/k5iDD6KyGrLJybN5rYKIv8GLSfCoMd6iK8ZbjMfFTxprtGxdp3seOwnOBwMLU1VdNVtV3VMTBAUFBf8PwAHgPDADrAMfgS7x6YoNY+sBcA4oZeX8ReAV2bMOXEjT8TJwl/7zEDiYhvPPLcM7wCwwCAwYmYT2B4AhoAV8sdZ6lsR+II5qFoCjsQ1Gr1cHlqw1Z5LkvOZG6h73ALhlrT0Up9vogl0I+ghQApatwnbvTtLOdM5nmTaXgQ/Ae2DESiddE2d8jJo+HzKblfMGcTxkK1AAc+re/cAVYC1O/gEVYFwKcQP4Kpf5vSj3Kh4BDKt7qz4BmN0xZMBR5xrwjmiMzFWlNyJBbAGXLJsNpdfxCUAfD8oOBX8Pf+4YXYd9IqTrE8BPHGRt5z8BE8AJ4LBcJ4FJufdbEEGKvngrSdpoVoDqP+RrQNvSGc0lAOCQlfMrLr1aevxjpbdpF3a/Ahi30qbnk+/xT2wr/bE8AtBnlgln47/0r7vs9FkG8FaJHY8RgCnskI08AthVYs7po/SrSn93PwZwROnv5BHAvk+hRSU2GSOAKaX/aC+00Zpn+nzOu41WrI2s7bGRPcl9IzOYU6WWlR22FvHktfPfgCu95DMPQGTNqVKzLZvUKWmVVfk9ZaWNYTpNX5Icp+0gojBPfjrL43ScF5pRyecoNqPSJo0XmiSvlGMyP3ojm525XptWKfcqHvaGlR8vfQIwg9aQVpATwLzyoxl3rGJGG/VMPf0LwDHruOI1VinJMClkKegj/FjfvCCFrHqP3c2I2yq+m5l5/Kfzt621B4M4WAMuZNxXzzht2taazSQGyzLixqqJOekQjRTG6w2xNW/lvOFpovF6zh84WomdtwI5Dbzog+NrsXPescDOmkGrdIZOCh/5OmKraVplZh/5CgoKgj3JdyvsHS0Y1nz2AAAAAElFTkSuQmCC" alt="instagram-new--v1"></img>
                            <img className='h-[30px] w-[30px] ' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsTAAALEwEAmpwYAAABHUlEQVR4nO3UvStGUQDHcS89RGRgNPoHjBgloz+ARUb5G+QpZTJgs1EGm41V3gaZLAolg1IiA+Xto1NnkO557n2eZ5B6vtu955zf99xf556mpgb/DnSijEu84So+d6ANE5hPLV5Be074sWyC6CmK+7MWN+MdO+hOCMoq84p1zKZ2+BAnhl2MZIyH93lsoJQSrP6afIRpDMSOP3LCv0ITqYqDoAv7auc5GR4FCxjFYY2CizzBpvrYyhOEig7qEExWFERJC2YqnPcUd+E/KSLYxjVeklHZzOWGR0EvdqsM30NrIcEP0SCW8JkTfo6+oqGl+AVDWMRjgZ33FA0fx1nBSm4wFQ5EVbVE0TCWcYr7eCXf4gRrGAvXctXBDf6Mb7qxe/M/XCA6AAAAAElFTkSuQmCC" alt="twitter--v2"></img>
                        </div>

                    </div>
                    <div className='h-full w-[100%] text-white font-serif flex flex-col justify-center items-center'>
                        <img className='h-[170px] w-[230px]' src={img7} alt="" />
                        <p className='ml-5 text-sm'>Go. Discover. Explore.</p>
                    </div>
                    <div className='h-full w-[79%] text-white font-serif flex flex-col justify-center items-center gap-4 text-center'>

                        <p >Explore the world from your inbox</p>
                        <p className='text-sm'>Let us inspire your next gateway with new destination and special deals.</p>
                    </div>

                </div>


            </div>





        </>
    )
}

export default Main