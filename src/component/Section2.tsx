import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";
import SliderButton from "../temp/SliderButton";

const slides = [
  {
    image: "/images/maggie1.png",
    name: "Maggi 2-Minute Noodles",
    desc: `The iconic Maggi that started it all.  
Ready in just two minutes, it’s the ultimate snack for anytime hunger strikes.  
Smooth, springy noodles with that familiar taste you grew up loving.  
A quick fix that’s always a comfort.`,
    nutrition: {
      energy: 299,
      protein: 5.6,
      carbohydrate: 44.5,
      sugars: 1.5,
      fibre: 2.5,
      fat: 11,
      sodium: 820.6,
    },
  },
  {
    image: "/images/maggie2.png",
    name: "Maggi Special Masala",
    desc: `A richer, spicier twist for the flavor adventurer.  
Packed with a secret blend of aromatic spices for a mouthwatering kick.  
Each bite bursts with bold, layered flavors that keep you coming back.  
Perfect for those who like life a little extra.`,
    nutrition: {
      energy: 320,
      protein: 6.2,
      carbohydrate: 48.1,
      sugars: 2.0,
      fibre: 3.0,
      fat: 12,
      sodium: 810.0,
    },
  },
  {
    image: "/images/maggie3.png",
    name: "Maggi Veggie Masala",
    desc: `A wholesome twist with the goodness of vegetables in every bite.  
Bright, colorful bits of veggies blend perfectly with the signature Maggi masala.  
Light yet satisfying, this is comfort food you can feel good about.  
Ideal for a quick, hearty lunch or snack.`,
    nutrition: {
      energy: 280,
      protein: 5.0,
      carbohydrate: 42.0,
      sugars: 1.0,
      fibre: 2.2,
      fat: 10,
      sodium: 800.0,
    },
  },
  {
    image: "/images/maggie4.png",
    name: "Maggi Chicken Noodles",
    desc: `Tender noodles infused with delicious chicken flavor.  
A rich, savory broth that warms you from the first spoonful.  
Boosted with protein to keep you energized through the day.  
A must-have for every non-veg noodle lover.`,
    nutrition: {
      energy: 310,
      protein: 5.8,
      carbohydrate: 46.0,
      sugars: 1.8,
      fibre: 2.7,
      fat: 11.5,
      sodium: 815.0,
    },
  },
];

const Section2 = () => {
  const [index, setIndex] = useState<number>(0);
  const current = slides[index];
  
  return (
    <>
      <div
        style={{
          background: "linear-gradient(135deg, #fca311, #ffd60a)",
          fontFamily: "Rowdies",
        }}
        className="w-full h-[vh] py-30 px-3"
      >

        {/* our rating and prices heading section  */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={index + "ourRange"}
            initial={{ y: -20, opacity: 0, scale: 0.9 }}
            whileInView={{ y: 0, opacity: 1, scale: 1 }}
            
            exit={{ y: 20, opacity: 0, scale: 0.9 }}
            transition={{
              type: "spring",
              //  stiffness: 120,
              damping: 8,
              duration: 0.6,
              ease: "easeInOut",
            }}
            viewport={{once:false,amount:0.5}}
            className="text-center font-black text-5xl py-4"
            style={{ fontFamily: "Rowdies" }}
          >
            OUR RANGE
          </motion.h1>
        </AnimatePresence>
  
   <div className="block lg:hidden">
         <SliderButton setIndex={setIndex} slideLenght={slides.length}></SliderButton>
      </div>

        {/* main secgion of maggie  */}
        <AnimatePresence mode="wait">
          <div
            key={index + current.name}
            className="flex flex-wrap p-10 lg:p-18 gap-15 items-center justify-center"
          >
            {/* maggie image and table  */}
            <div className="flex-1 flex flex-col lg:flex-row justify-center items-center gap-2">
              {/* maggie  */}
              <motion.div
                className="max-w-80 lg:max-w-[350px]"
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                  viewport={{once:false,amount:0.5}}
                key={index + current.image}
              >
                <img
                  src={current.image}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </motion.div>

              {/* table  */}
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                  viewport={{once:false,amount:0.5}}
                className="p-10 lg:p-5 rounded-4xl"
                key={index + "table"}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.65)",
                }}
              >
                <h3 className="text-lg font-semibold text-center my-1.5">
                  Nutrition Value
                </h3>
                <table>
                  <tbody>
                    <tr className="flex justify-evenly items-center gap-1">
                      <td>Energy (kcal)</td>
                      <td>{current.nutrition.energy}</td>
                    </tr>
                    <tr className="flex justify-evenly items-center">
                      <td>Protein (g)</td>
                      <td>{current.nutrition.protein}</td>
                    </tr>
                    <tr className="flex justify-evenly items-center">
                      <td>Carbohydrate (g)</td>
                      <td>{current.nutrition.carbohydrate}</td>
                    </tr>
                    <tr className="flex justify-evenly items-center">
                      <td>Total Sugars (g)</td>
                      <td>{current.nutrition.sugars}</td>
                    </tr>
                    <tr className="flex justify-evenly items-center">
                      <td>Fibre (g)</td>
                      <td>{current.nutrition.fibre}</td>
                    </tr>
                    <tr className="flex justify-evenly items-center">
                      <td>Total Fat (g)</td>
                      <td>{current.nutrition.fat}</td>
                    </tr>
                    <tr className="flex justify-evenly items-center">
                      <td>Sodium (mg)</td>
                      <td>{current.nutrition.sodium}</td>
                    </tr>
                  </tbody>
                </table>
              </motion.div>


            </div>


            {/* maggie text  */}
            <AnimatePresence mode="wait">
              <motion.div className="flex-1 flex flex-col items-center text-center lg:text-start  lg:items-start" key={index + current.desc}>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                    viewport={{once:false,amount:0.5}}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="text-3xl lg:text-6xl text-amber-900 font-black tracking-relaxed my-2"
                >
                  {current.name}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="text-lg text-amber-800 leading-relaxed "
                  style={{ whiteSpace: "pre-line" }}
                >
                  {current.desc}
                </motion.p>

                <motion.button
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  whileHover={{y:5,scale:1.2}}
                  exit={{ y: -10, opacity: 0 }}
                    viewport={{once:false,amount:0.5}}
                  transition={{ delay: 0.4, duration: 0.6, ease: "easeInOut" }}
                  className="px-4 py-2 my-4 text-center font-semibold cursor-pointer text-amber-50 rounded-2xl shadow-lg 
                  hover:font-bold hover:text-ambe r-700 border-amber-700 duration-90 ease-out"
                  style={{
                    background: "linear-gradient(135deg, #fca311, #ffd60a)",
                  }}
                >
                  Explore-More
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>
        </AnimatePresence>



        {/* left rilght button  */}
      <div className="hidden lg:block">
         <SliderButton setIndex={setIndex} slideLenght={slides.length}></SliderButton>
      </div>
       
      </div>
    </>
  );
};

export default Section2;
