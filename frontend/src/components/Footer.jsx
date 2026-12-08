import React from 'react';
import PlayIcon from 'src/assets/playIcon.svg?react';
import Instagram from 'src/assets/footer/instagram.svg?react';
import Twitter from 'src/assets/footer/twitter.svg?react';
import Youtube from 'src/assets/footer/youtube.svg?react';
import Tiktok from 'src/assets/footer/tiktok.svg?react';
import Facebook from 'src/assets/footer/facebook.svg?react';
import Company from 'src/assets/footer/company.svg?react';
import AdsBtn from 'src/assets/footer/adsBtn.svg?react';
import QrCode from 'src/assets/footer/qrcode_github.png';


const Footer = () => {


    function getAllItemsByPrefix(prefix) {
        const items = [];

        // Loop through every single key in localStorage
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);

            // Check if the key starts with your prefix (e.g., 'user_')
            if (key.startsWith(prefix)) {
                const value = localStorage.getItem(key);

                try {
                    // Parse the JSON string back into an object
                    items.push(JSON.parse(value));
                } catch (e) {
                    // Fallback in case the item wasn't a valid JSON string
                    items.push(value);
                }
            }
        }

        return items;
    }

    // Example usage:
    const allItems = getAllItemsByPrefix('visited_');
    console.log(allItems,"Footer");
    // Outputs an array of your objects: [{id: 101, name: "Alice"}, {id: 102, name: "Bob"}]



    // const savedUser = JSON.parse(localStorage.getItem('user'));
    // console.log(savedUser.name);


    return (
        <div className="flex flex-col gap-6 w-full h-full justify-center items-center  py-8 bg-black ">

            {/* Previously viewed or searched  */}
            {/* <div className="w-full lg:w-[80%]  h-full p-4">

                <p className="h3  text-white"> Recently Viewed</p>

                {
                    // (

                    //     <div></div>


                    // ) : (

                    // )

                    <div className='w-full h-20 flex  items-center'>
                        <p className="h4 text-dark-1">
                            You have no recently viewed pages
                        </p>
                    </div>






                }



            </div> */}

            {/* Standard footer */}
            <div className='flex flex-col gap-8 w-full lg:w-[70%] xl:w-[50%] h-full'>

                {/* buttons */}
                <div className="flex flex-col lg:flex-row justify-center items-center gap-4">
                    <button className="flex lg:hidden bg-n-1 text-black px-8 py-1 rounded-2xl items-center p3 font-semibold">Get IMDB app</button>
                    <button className="flex  bg-dark-4  text-blue-700 px-8 py-1 rounded-2xl items-center p3">Sign in for more access</button>
                </div>

                {/* social media */}
                <div className='flex w-full h-full gap-4 p-2 justify-center items-center'>
                    {/* instagram */}
                    <div className="w-full h-full flex flex-col justify-center items-center   lg:border-2 lg:border-dark-2 rounded-lg overflow-hidden p-4">
                        <p className='hidden lg:flex h4-bold'>Follow us on</p>
                        <div className='flex w-full h-full gap-4 py-2 justify-center items-center'>
                            <button className='rounded-full p-3 hover:bg-dark-4'>
                                <Twitter />
                            </button>
                            <button className='rounded-full p-3 hover:bg-dark-4'>
                                <Instagram />
                            </button>
                            <button className='rounded-full p-3 hover:bg-dark-4'>
                                <Facebook />
                            </button>
                            <button className='rounded-full p-3 hover:bg-dark-4'>
                                <Youtube />
                            </button>
                            <button className='rounded-full p-3 hover:bg-dark-4'>
                                <Tiktok />
                            </button>
                        </div>

                    </div>

                    {/* QR */}
                    <div className="hidden lg:flex w-full h-[stretch] justify-between items-center   lg:border-2 lg:border-dark-2 rounded-lg overflow-hidden  gap-4 px-4">
                        <div className='flex flex-col'>
                            <p className='hidden lg:flex h4-bold'>Visit Github Repo</p>
                            <p className='hidden lg:flex text-dark-2/50'>Scan QR</p>
                        </div>

                        <div className='w-32 h-full border-2 border-white'>
                            <img
                            src={QrCode}
                            loading = 'lazy'/>
                        </div>


                    </div>

                </div>

                {/* links */}
                <div className='flex flex-wrap w-full h-max gap-4 py-2 justify-center items-center px-24 p2'>


                    <a className="text-white ">Help Site</a>
                    <a className="text-white ">Index IMDbPro Box</a>
                    <a className="text-white hover:cursor-pointer p2">Office</a>
                    <a className="text-white hover:cursor-pointer">Mojo License</a>
                    <a className="text-white hover:cursor-pointer">IMDb Data</a>
                    <a className="text-white hover:cursor-pointer">Press</a>
                    <a className="text-white hover:cursor-pointer">Room Advertising Jobs Conditions</a>
                    <a className="text-white  hover:cursor-pointer">Use Privacy</a>
                    <a className="text-white hover:cursor-pointer">Policy</a>
                    <a className="text-white  hover:cursor-pointer ">Your Ads Privacy Choices</a>


                    <a className="text-white  flex gap-2">
                        <AdsBtn />Your Ads Privacy Choices</a>

                </div>


                {/* copyright */}
                <div className='w-full h-full flex flex-col gap-4 justify-center items-center'>

                    <Company />

                    <p className='p3'>&copy; 2026 IMDB. All rights reserved.</p>

                </div>

            </div>


        </div>
    )

}


export default Footer;