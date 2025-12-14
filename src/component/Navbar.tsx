import { motion } from "framer-motion"


const Navbar = () => {
  return (
    <>
    <motion.div 
      initial={{y:20,opacity:0}}
      animate={{y:0,opacity:1}}
      transition={{
        type:'spring',
        delay:0.4,
        duration:0.85,
        damping:9,
        stiffness:150,
        ease:'easeIn'
      }}
    className="w-[60vw] fixed top-0 bg-black text-white flex justify-evenly items-center"
    style={{clipPath:' polygon( 0 0, 50px 100%,calc(100% - 50px) 100%,  100% 0)',
     fontFamily: 'Poppins, sans-serif'}}>
             <ul
             className="hidden lg:flex gap-5 items-center">
              <li className="cursor-pointer font-semibold text-lg hover:text-[#f9c74f] duration-150 ease-out">Home</li>
              <li className="cursor-pointer font-semibold text-lg hover:text-[#f9c74f] duration-150 ease-out">Recepie</li>
              <li className="cursor-pointer font-semibold text-lg hover:text-[#f9c74f] duration-150 ease-out">Stories</li>
             </ul>

             <img src="/images/logo.png" width={100} alt="" />

             <ul
             className="hidden lg:flex gap-5 items-center">
              <li className="cursor-pointer font-semibold text-lg hover:text-[#f9c74f] duration-150 ease-out">Shop</li>
              <li className="cursor-pointer font-semibold text-lg hover:text-[#f9c74f] duration-150 ease-out">Contack</li>
              <li className="cursor-pointer font-semibold text-lg hover:text-[#f9c74f] duration-150 ease-out">Falvour</li>
             </ul>
    </motion.div>
    </>
  )
}

export default Navbar