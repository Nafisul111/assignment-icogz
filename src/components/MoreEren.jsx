import React from "react";
import ErenPic from "../assets/eren.webp";
const MoreEren = () => {
    return (
        <div className="w-[600px] md:w-[85%] mx-auto relative flex flex-col items-center justify-center py-16 px-4">

            <hr className="w-full border-gray-200 mb-8" />

            <div className="flex bg-white flex-col absolute top-10 items-center text-center">

                <div className=' h-[60px] w-[60px]     rounded-[50%] text-white'>
                    <img src={ErenPic} alt="" className='object-cover' />
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Eren</h2>
                <p className="text-gray-600 mb-6">
                    let's build something amazing together
                </p>
                <button className="bg-gray-900 mb-16  text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
                    Get in touch
                </button>
            </div>


        </div>
    );
};

export default MoreEren;
