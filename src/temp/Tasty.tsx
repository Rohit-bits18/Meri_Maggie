import { motion } from 'framer-motion'
const Tasty = () => {
  return (
    <>
    <motion.div id='tasty'
    className='flex flex-col items-start justify-center gap-4 w-[22rem]'>

      <motion.h3
      initial={{x:-50,opacity:0}}
    animate={{x:0,opacity:1}}
    transition={{
      type:'spring',
      delay:0.6,
      duration:0.9,
      ease:'easeInOut',
      damping:5,
      stiffness:100
    }}
      className='font-bold text-xl font-serif tracking-relaxed'
      style={{ whiteSpace: "pre-line" }}>
        Hot, tasty, and ready in minutes — your quick fix for hunger without compromising on taste.</motion.h3>

      <motion.p
      initial={{x:-50,opacity:0}}
    animate={{x:0,opacity:1}}
    className='font-serif text-lg text-amber-900'
    transition={{
      type:'spring',
      duration:0.9,
      delay:0.8,
      ease:'easeInOut',
      damping:5,
      stiffness:100

    }}>Made with love, fresh ingredients, and the perfect blend of spices for that homemade touch.</motion.p>

       <motion.button
      initial={{x:-50,opacity:0}}
    animate={{x:0,opacity:1}}
    transition={{
      type:'spring',
      duration:0.9,
      delay:1.1,
      ease:'easeInOut',
      damping:5,
      stiffness:100
    }}
      className='bg-red-500 text-white cursor-pointer px-4 py-2 text-center rounded-lg shadow-lg
      hover:bg-red-600 duration-150 ease-out'>Order Now</motion.button>
     
    </motion.div>
    </>
  )
}

export default Tasty