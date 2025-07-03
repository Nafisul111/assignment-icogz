import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Bookmark, Heart, Mail } from 'lucide-react';
import ErenPic from '../assets/eren.webp';
import { carouselSlides } from '../utilities/StaticArray';
const OnBoard = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const sliderRef = useRef(null);

    function SampleNextArrow(props) {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{ ...style, display: "block", background: "pink", color: "white", borderRadius: "50%" }}
                onClick={onClick}
            />
        );
    }

    function SamplePrevArrow(props) {
        const { className, style, onClick } = props;
        return (
            <div
                className={className}
                style={{ ...style, display: "block", background: "pink", color: "white", borderRadius: "50%", }}
                onClick={onClick}
            />
        );
    }


    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
        afterChange: (current) => setActiveSlide(current),
    };

    const handleThumbnailClick = (index) => {
        setActiveSlide(index);
        sliderRef.current.slickGoTo(index);
    };



    return (
        <div className="min-h-screen mt-[160px] md:mt-auto p-4 md:p-8 ">
            {/* Header Section */}
            <div className="my-8 ">
                <div className="w-[100%] md:w-[80%] mx-auto ">
                    <h1 className="text-xl md:text-2xl mb-6 font-bold text-gray-800">Onboarding #Exploration</h1>
                    <div className='flex justify-between items-center w-full'>
                        <div className="min-w-[600px] md:min-w-auto flex items-center gap-4">
                            <div className='h-[60px] w-[60px]  rounded-[50%] text-white'>
                                <img src={ErenPic} alt="" className='object-cover' />
                            </div>
                            <span className="text-[12px] md:text-md font-medium text-black">Eren</span>
                            <span className="text-[12px] md:text-sm text-green-600 font-medium">Available for work</span>
                            <button className="hidden md:block text-sm font-medium opacity-50">Follow</button>
                        </div>
                        <div className='  flex items-center justify-center gap-2 md:gap-4'>

                            <div className='border-[2px] border-[#f1f1f1] p-2 rounded-[50%] flex items-center justify-center  '>

                                <Heart size={20} strokeWidth={1.3} />
                            </div>
                            <div className='border-[2px] border-[#f1f1f1] p-2 rounded-[50%] flex items-center justify-center  '>

                                <Bookmark size={20} strokeWidth={1.3} />
                            </div>
                            <button className="px-2 py-2 md:px-4 md:py-2 whitespace-nowrap bg-black text-white rounded-[50px] hover:opacity-50 transition-colors">
                                <span className='hidden md:block'> Get in touch</span>
                                <Mail size={20} strokeWidth={1} className='block md:hidden' />
                            </button>
                        </div>
                    </div>
                </div>

            </div>
            <div>
                {/* Main Slider */}
                <div className="mx-auto mt-12 w-[800px] py-16 px-8 bg-[#f7f7f7] shadow-md">
                    <Slider
                        {...settings}
                        ref={sliderRef}
                        className="h-full w-full"
                    >
                        {carouselSlides.map((item, index) => (
                            <div key={index} className="h-[500px] w-[700px] flex items-center justify-center bg-gray-100 overflow-hidden">
                                <img
                                    src={item.imageUrl}
                                    className="w-full h-full object-cover"
                                    alt={`Slide ${index + 1}`}
                                />
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Thumbnails */}
                <div className='min-w-[600px] overflow-auto mx-auto flex items-center justify-center my-8 gap-2 md:gap-4'>
                    {carouselSlides.map((item, index) => (
                        <div
                            key={index}
                            onClick={() => handleThumbnailClick(index)}
                            className={`p-2 bg-[#f6f6f6]  cursor-pointer h-[140px]  min-w-[180px] flex items-center justify-center  overflow-hidden border-4 rounded-[20px] ${activeSlide === index ? "border-pink-900 " : "border-transparent"}`}
                        >
                            <img
                                src={item.imageUrl}
                                className="w-full h-full object-cover rounded-[10px]"
                                alt={`Thumbnail ${index + 1}`}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className='w-[800px] mx-auto my-16 '>
                <p>Yo, what's up guys! 🥳</p>
                <p>It's tiring to write a different description for each shot, just like the shot and move <br /> on, love ya! 😘</p>
                <p>Let's create something amazing together! 🧑‍🎨</p>
            </div>

        </div>
    );
};

export default OnBoard;