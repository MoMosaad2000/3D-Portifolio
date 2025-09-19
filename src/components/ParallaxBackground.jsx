// src/components/ParallaxBackground.jsx
import { motion as Motion, useScroll, useSpring, useTransform } from "framer-motion";

// ✅ استيراد الصور من src/assets
import skyImg from "../assets/sky.jpg";
import mountain1Img from "../assets/mountain-1.png";
import mountain2Img from "../assets/mountain-2.png";
import mountain3Img from "../assets/mountain-3.png";
import planetsImg from "../assets/planets.png";

const ParallaxBackground = () => {
    const { scrollYProgress } = useScroll();
    const x = useSpring(scrollYProgress, { damping: 50, stiffness: 120 });

    const mountain3Y = useTransform(x, [0, 0.5], ["0%", "70%"]);
    const planetsX = useTransform(x, [0, 0.5], ["0%", "-20%"]);
    const mountain2Y = useTransform(x, [0, 0.5], ["0%", "30%"]);
    const mountain1Y = useTransform(x, [0, 0.5], ["0%", "0%"]);

    return (
        <section className="absolute inset-0 bg-black/40">
            <div className="relative h-screen overflow-y-hidden">
                {/* Background Sky */}
                <div
                    className="absolute inset-0 -z-50 h-screen w-full"
                    style={{
                        backgroundImage: `url(${skyImg})`,
                        backgroundPosition: "bottom",
                        backgroundSize: "cover",
                    }}
                />

                {/* Mountain Layer 3 */}
                <Motion.div
                    className="absolute inset-0 -z-40"
                    style={{
                        backgroundImage: `url(${mountain3Img})`,
                        backgroundPosition: "bottom",
                        backgroundSize: "cover",
                        y: mountain3Y,
                    }}
                />

                {/* Planets */}
                <Motion.div
                    className="absolute inset-0 -z-30"
                    style={{
                        backgroundImage: `url(${planetsImg})`,
                        backgroundPosition: "bottom",
                        backgroundSize: "cover",
                        x: planetsX,
                    }}
                />

                {/* Mountain Layer 2 */}
                <Motion.div
                    className="absolute inset-0 -z-20"
                    style={{
                        backgroundImage: `url(${mountain2Img})`,
                        backgroundPosition: "bottom",
                        backgroundSize: "cover",
                        y: mountain2Y,
                    }}
                />

                {/* Mountain Layer 1 */}
                <Motion.div
                    className="absolute inset-0 -z-10"
                    style={{
                        backgroundImage: `url(${mountain1Img})`,
                        backgroundPosition: "bottom",
                        backgroundSize: "cover",
                        y: mountain1Y,
                    }}
                />
            </div>
        </section>
    );
};

export default ParallaxBackground;
