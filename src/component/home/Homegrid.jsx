
import GridMotion from './GridMotion';
import SideRays from './Sideray';

const items = [
    <span className="text-4xl font-serif italic text-yellow-500">
        Organic
    </span>,
    <span className="text-4xl font-black text-green-600">
        HANDMADE
    </span>,
    <span className="text-4xl font-light tracking-widest">
        BOTANICAL
    </span>,
];

const HomeGrid = () => {
    return (
        <section className="relative w-full h-[150px] overflow-hidden bg-fourth">

            {/* SideRays Background */}
            <div className="absolute inset-0 z-0 bg-fourth">
                <SideRays
                    height="150px"
                    backgroundColor="var(--color-third)"
                    rayColor1="var(--color-fourth)"
                    rayColor2="var(--color-fourth)"
                    origin="bottom-right"
                    speed={6}
                    intensity={4}
                    spread={4}
                    density={5}
                    followMouse={true}
                    blend={1}
                    sharpness={3.5}
                    tilt={-20}
                    falloff={0.5}
                    glow={1}
                    saturation={1}
                    dust={1}
                    mouseInfluence={0.5}
                    intro
                    lightMode={false}
                    opacity={0.8}
                />
            </div>

            {/* GridMotion Foreground */}
            <div className="relative z-10 w-full h-full">
                <GridMotion
                    items={items}
                    tileColor="#164338"
                    textColor="#FFFFFF"
                    fade={0}
                    rows={2}
                    aspectRatio={0.8}
                    gap={16}
                    radius={20}
                    angle={0}
                    speed={100}
                    dim={0}
                    direction="alternate"
                    grayscale={false}
                />
            </div>

        </section>
    );
};

export default HomeGrid;
