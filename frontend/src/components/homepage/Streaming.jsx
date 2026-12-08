
import React, { useState } from 'react';
import { useHomePageSections } from 'src/hooks/useHomePageSections';
import Slider from '../Slider';
import { NavLink } from 'react-router-dom';




const Streaming = () => {

    const [providerIndex, setProviderIndex] = useState(0);

    const {
        data: sections,
        isLoading: loading,
        error,
        refetch
    } = useHomePageSections("streaming");

 

    const streamingData = Array.isArray(sections) ? sections?.data : [];
    const selectedProvider = streamingData[providerIndex] || streamingData[0] || null;
    const providerData = selectedProvider?.edges || [];

    const handleClick = (index) => {
        if (providerIndex !== index) {
            setProviderIndex(index);
        }
    };

    // if (error) {
    //     return <Error onRetry={refetch} className='' />;
    // }

    return (
        <div className='relative w-full h-full py-12'>

            {/* Logic is to map ott appps and assigning that data to slider below */}
            {/* // Slider only shows the selected ott app data ... */}


            <div className='absolute  flex  top-16  w-full h-[50%] justify-center items-start md:flex cursor-not-allowed pointer-events-none'>

                <span className='text-[clamp(2rem,14vw,12rem)]  text-gray-400 font-extrabold opacity-5 -z-20 '>  Explore
                </span>
            </div>

            <div className='w-full flex flex-col '>

                <NavLink to="/search/explore/streaming">

                    <div className=' flex flex-col px-4 py-2 gap-4  items-center'>

                        <div className='w-full flex gap-4 items-center justify-start'>
                            <span className='px-1 py-2 bg-n-1 rounded-full' />
                            <h1 className='h3 text-dark-1 hover:text-n-1'>Streaming</h1>

                        </div>


                    </div>

                </NavLink>

                <div className='min-w-full h-max flex gap-4 p-4 overflow-y-scroll'
                    style={{
                        scrollbarWidth: "none",
                    }}>

                    {streamingData?.map((item, index) => {
                        return (
                            <button key={index} className={`p-2 px-4 items-center text-nowrap w-max justify-center rounded-xl bg-dark-4/50  ${providerIndex == index ? " text-n-1 " : " text-white"}`} onClick={() => handleClick(index)}

                            >
                                {item.providerName}
                            </button>


                        )
                    })}

                </div>

                <Slider items={providerData} loading={loading} query={(item) => item} error={error} refetch={refetch} />


            </div>

        </div>
    )
}

export default Streaming
