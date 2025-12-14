import { motion } from "framer-motion";
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";

interface propType {
  slideLenght: number;
  setIndex: React.Dispatch<React.SetStateAction<number>>;
}

const SliderButton = (props: propType) => {
  return (
    <>
      <div className="flex justify-center gap-3">
        <motion.div
          whileHover={{ y: 5, scale: 1.1 }}
          className="bg-white/30 rounded-full p-4 text-center text-black  cursor-pointer hover:text-semibold
                    hover:bg-white/50 duration-200 ease-out  "
          onClick={() => {
            props.setIndex(
              (prev: number) =>
                (prev - 1 + props.slideLenght) % props.slideLenght
            );
          }}
        >
          <FaAngleLeft />
        </motion.div>

        <motion.div
          whileHover={{ y: 5, scale: 1.1 }}
          className="bg-white/30 rounded-full p-4 text-center text-black  cursor-pointer hover:text-semibold
                    hover:bg-white/50 duration-200 ease-out"
          onClick={() => {
            props.setIndex((prev: number) => (prev + 1) % props.slideLenght);
          }}
        >
          <FaAngleRight />
        </motion.div>
      </div>
    </>
  );
};

export default SliderButton;
