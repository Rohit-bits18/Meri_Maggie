import { motion } from 'framer-motion'

const MintueTwo = () => {
  return (
    <>
      <motion.div 
      initial={{x:30,opacity:0}}
      animate={{x:0,opacity:1}}
      transition={{
        type:'spring',
        delay:0.4,
        duration:0.5,
        ease:'easeIn',
        damping:8,
        stiffness:120
      }}
      className='flex flex-col items-center gap-3 w-[15rem] bg-white/30 rounded-2xl p-3'>
            <h3 
             className='font-bold text-center text-xl font-serif tracking-relaxed'>Cook in Just 2 Minutes ⏱</h3>
            <p
            className='text-center'>Quick, easy, and delicious — perfect for any time of the day!</p>
           <button
                 className='bg-red-500 text-white font-semibold cursor-pointer px-3 py-2 text-center rounded-lg shadow-lg
                 hover:bg-red-600 duration-150 ease-out'>Order Now</button>
      </motion.div>
    </>
  )
}

export default MintueTwo