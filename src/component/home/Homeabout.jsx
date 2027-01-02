
import { useRef } from 'react';
import Crosshair from './Crosshair';

import { abt } from '../../assest/images/img';
import Buttonsec from '../common/Buttonsec';
import homePage from '../../data/Home/data';

const { about } = homePage;

const Homeabout = () => {
    const containerRef = useRef(null);

    return (
        <div
            ref={containerRef}
            className="relative overflow-hidden bg-[rgba(67,170,92,0.12)] md:px-20 md:py-10 grid grid-cols-1 p-5 mt-10 md:mt-15 md:grid-cols-3 items-center justify-center justify-items-center md:gap-10"
        >

            <Crosshair
                containerRef={containerRef}
                color="#164333"
                targetEffect="lock"
                thickness={2}
                opacity={0.85}
                smoothing={1}
                showCoordinates={true}
                lineStyle="solid"
                blendMode="normal"
                gap={5}
                fade={0}
                clickPulse
                hideCursor={true}
            />

            {/* Image section */}
            <div data-crosshair-target className="relative z-10 ">
                <img
                    className="data-crosshair-target rounded-lg object-cover object-[70%_0%] h-80 md:h-100 w-full"
                    src={abt}
                    alt=""
                />

                <div data-crosshair-target className="hidden md:block absolute mt-[-118px] ml-[255px] p-5 h-30 w-30 rounded-full bg-fourth">
                    <h1 className=" text-[18px] text-center txt-primary text-secondary">
                        {about.badge}
                    </h1>
                </div>
            </div>

            {/* About content */}
            <div className="relative z-10 md:space-y-5 content-center text-secondary mt-5 md:content-none">
                <p data-crosshair-target className="capitalize text-3 txt-primary  ">
                    {about.label}
                </p>

                <h1 data-crosshair-target className="text-[30px] font-bold p-0 txt-primary ">
                    {about.heading}
                </h1>

                <p data-crosshair-target className="mb-5 text-2 txt-secondary">
                    {about.description}
                </p>

                <Buttonsec data-crosshair-target />
            </div>

            {/* Details section */}
            <div data-crosshair-target className="relative z-10 mt-10 md:mt-0 txt-primary text-secondary">
                {about.details.map((item) => (
                    <div data-crosshair-target
                        key={item.number}
                        className="flex items-center flex-wrap gap-x-3 border-b pb-4 border-[rgba(22,67,51,0.12)] space-y-4 mt-4 first:mt-0"
                    >
                        <p className="font-bold text-3">{item.number}</p>
                        <h1 className="text-2 font-bold ">{item.title}</h1>
                        <p className="text-3">{item.text}</p>
                    </div>
                ))}
            </div>

        </div >
    );
};

export default Homeabout;
