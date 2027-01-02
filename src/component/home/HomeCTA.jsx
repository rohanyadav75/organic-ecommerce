import React from 'react'
import { cta } from '../../assest/images/img'
import Button from '../common/Button'
import homePage from '../../data/Home/data'
import Ripple from './Ripple'
import FoldText from './Foldtext'

const { contact } = homePage

const HomeCTA = () => {
    return (
        <div className="relative overflow-hidden h-60 md:mt-15 md:h-80">

            {/* Ripple Background */}
            <div className="absolute inset-0 z-0 w-full h-full">
                <Ripple
                    src={cta}
                    imagePositionY={0.25}
                    brushSize={150}
                    strength={0.2}
                    swirl={1}
                    rings={4}
                    grayscale={false}
                    spread={5}
                    fade={3}
                    spacing={15}
                    dispersion={0}
                    glint={0}
                    tint="#164333"
                    tintAmount={0.1}
                    highlightColor="#ffffff"
                    trigger="both"
                    clickStrength={2}
                    quality="low"
                    enabled
                />
            </div>

            {/* CTA Content */}
            <div className="relative z-10 p-5 flex items-center h-full">
                <div className="txt-primary space-y-2">
                    {/* <h1 className="font-bold text-[24px] md:text-5xl md:mt-5 leading-tight text-third">
                        {contact.title}
                    </h1> */}
                    <FoldText className='!text-white !txt-primary'
                        text={contact.title}
                        foldStyle="flip"
                        splitBy="char"
                        hinge="top"
                        trigger="loop"
                        foldAngle={90}
                        duration={1.1}
                        stagger={0.05}
                        staggerFrom="center"
                        ease="expo.out"
                        loopDelay={1.6}
                        hoverRefold
                        refoldRadius={150}
                        refoldAngle={60}
                        perspective={500}
                        creaseShading={0.8}
                        fontSize={50}
                        fontWeight={800}
                    />

                    <Button />
                </div>
            </div>

        </div>
    )
}

export default HomeCTA