import { motion } from "framer-motion";

const Bowl = () => {
  return (
    <>
       <div
          className="absolute top-[60%] left-[50%] w-full h-90 lg:w-[500px] lg:h-[500px]  bg-black text-center"
          style={{
            borderRadius: "40% 60% 60% 40% / 50% 50% 50% 50%",
            transform: "translate(-50%,-50%)",
            zIndex: 0,
          }}
        >
          {/* matter ke dane wala background  */}
          <img
            src="/images/pea.png"
            className="absolute "
            style={{ top: "0%", zIndex: -1 }}
            alt=""
          />

          {/* the big promotion heading of maggie  */}
          <motion.h1
            initial={{ y: -50, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 120,
              duration: 0.65,
              ease: "easeOut",
              delay: 0.4,
              damping: 8,
            }}
            className="text-8xl lg:text-9xl text-white/90 font-black"
            style={{ zIndex: 2,fontFamily:"Rowdies, cursive;" }}
          >
            MAGGIE
          </motion.h1>

          {/* noddles ke bowl wala image and animation  */}
          <div className="relative w-[100%] h-full">
            <motion.img
              src="/images/bowl.png"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.8,
                ease: "easeOut",
              }}
              style={{ zIndex: 2 }}
              alt="image of bowl"
            />
          </div>
        </div>  
    </>
  );
};

export default Bowl;
