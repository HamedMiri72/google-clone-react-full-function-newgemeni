import { useContext } from 'react';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/Context';

const Main = () => {



    const {onSent, recentPrompt,showResult, loading, resultData, input, setInput} = useContext(AppContext);
  return (
    <div className='flex-1 min-h-screen relative pb-15 '>

        {/* navbar */}
      <nav className='flex items-center justify-between font-[22px] p-5 bg-gray-50'>

        <p>Gemeni</p>
        <img src={assets.user_icon} alt="" className='w-10 rounded-full'/>
      </nav>

        {/* main container */}
      <div className='max-w-225 m-auto '>

        {!showResult
        ? 
        <>
        <div className='px-5 text-5xl font-medium my-25'>
            <p><span className='bg-linear-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent'>Hello, Dev.</span></p>
            <span className='text-gray-300'>How can i help you today?</span>
        </div>

        <div className='grid grid-cols-4 gap-3.5 p-5'>
            <div className='h-50 p-3.5 bg-gray-100 rounded-2xl relative cursor-pointer hover:bg-gray-200'>
                <p className='text-[17px] text-[#585858]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
                <img src={assets.compass_icon} alt="" className='absolute w-9 right-2.5 bottom-2.5 bg-white rounded-full p-1.5'/>
            </div>

            <div className='h-50 p-3.5 bg-gray-100 rounded-2xl relative cursor-pointer hover:bg-gray-200'>
                <p className='text-[17px] text-[#585858]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
                <img src={assets.bulb_icon} alt="" className='absolute w-9 right-2.5 bottom-2.5 bg-white rounded-full p-1.5'/>
            </div>

            <div className='h-50 p-3.5 bg-gray-100 rounded-2xl relative cursor-pointer hover:bg-gray-200'>
                <p className='text-[17px] text-[#585858]'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <img src={assets.message_icon} alt="" className='absolute w-9 right-2.5 bottom-2.5 bg-white rounded-full p-1.5'/>
            </div>

            <div className='h-50 p-3.5 bg-gray-100 rounded-2xl relative cursor-pointer hover:bg-gray-200'>
                <p className='text-[17px] text-[#585858]'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <img src={assets.code_icon} alt="" className='absolute w-9 right-2.5 bottom-2.5 bg-white rounded-full p-1.5'/>
            </div>
            
        </div>
        </>
        :
        <div className='py-[5%] max-h-[70vh] overflow-y-scroll hide-scrollbar'>

            <div className='mx-12.5 flex items-center gap-5'>
                <img src={assets.user_icon} alt="" className='w-12.5 rounded-full'/>
                <p>{recentPrompt}</p>
            </div>

            <div className='mx-12.5 gap-5 flex flex-col mt-15 items-start'>
                <img src={assets.gemini_icon} alt=""  className='w-12.5 rounded-full'/>
                {loading ?
                
                    <div className='w-full flex flex-col gap-3'>
                        <div className='h-4 bg-linear-to-r from-gray-300 via-blue-400 to-gray-300 rounded-full animate-pulse'></div>
                        <div className='h-4 bg-linear-to-r from-gray-300 via-blue-400 to-gray-300 rounded-full animate-pulse'></div>
                        <div className='h-4 bg-linear-to-r from-gray-300 via-blue-400 to-gray-300 rounded-full animate-pulse w-5/6'></div>
                    </div>
                    :
                    <p dangerouslySetInnerHTML={{__html:resultData}} className='text-3.5 font-light leading-loose'></p>
            }
                
            </div>

        </div>
        }


        

        <div className='px-5 m-auto absolute bottom-0 w-screen max-w-225'>
            <div className='flex items-center justify-between gap-5 bg-gray-100 rounded-full px-2.5 py-2.5'>
                <input type="text"  placeholder='Enter a prompt here' className='flex-1 outline-none bg-transparent p-2 border-none text-4.5' value={input} onChange={(e) => setInput(e.target.value)}/>
                <div className='flex gap-3.5 items-center '>
                    <img src={assets.gallery_icon} alt="" className='w-6'/>
                    <img src={assets.mic_icon} alt="" className='w-6'/>
                    <img src={assets.send_icon} alt="" className='w-6' onClick={() => onSent()}/>
                </div>
            </div>
            <p className='text-3.5 mx-12  mt-2 text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. tem delectus ex odio, perferendis?</p>
        </div>


      </div>



    </div>
  )
}

export default Main
