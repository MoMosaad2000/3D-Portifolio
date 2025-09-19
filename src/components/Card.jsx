import { motion as Motion } from "framer-motion";
const Card = ({ text, style, image, containerRef }) => {
    return image && !text ? (
        <Motion.img className="absolute w-15 cursor-grab" src={image} style={style}
            whileHover={{ scale: 1.35 }}
            drag
            dragConstraints={containerRef}
            dragElastic={1}
        
        />) : (

            <Motion.div
                className="absolute px-1 py-4 text-xl text-center rounded-full ring ring-gray-700 font-extralight bg-storm q-[12rem] cursor-grab"
                style={style}
                whileHover={{ scale: 1.85 }}
                drag
                dragConstraints={containerRef}
                dragElastic={1}
        >
            {text}
        </Motion.div>
    );
};

export default Card;