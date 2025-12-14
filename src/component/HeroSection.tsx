import Bowl from "../temp/Bowl";
import Tasty from "../temp/Tasty";
import MintueTwo from "../temp/MintueTwo";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <>
      <div
        className="realtive w-full h-screen py-5 px-3"
        style={{
          background: "radial-gradient(circle, #FFE34C 0%, #FFB900 100%)",
          objectFit: "cover",
          backgroundRepeat: "no-repeat",
        }}>
          
           {/* <img src="./images/tomato.png" alt="tomato" className="absolute " style={{width:"150px",top:'10%',zIndex:0}} />
      <img src="./images/tomato.png" alt="tomato" className="absolute " style={{width:"150px",top:'50%',zIndex:0}} />
      <img src="./images/tomato.png" alt="tomato" className="absolute " style={{width:"150px",top:'50%',zIndex:0}} />
      <img src="./images/tomato.png" alt="tomato" className="absolute " style={{width:"150px",top:'50%',zIndex:0}} />
      <img src="./images/basil1.png" alt="basil1" className="absolute " style={{width:"150px",top:'50%',zIndex:0}} />
      <img src="./images/basil1.png" alt="basil2" className="absolute " style={{width:"150px",top:'50%',zIndex:0}} /> */}

              
        <div className="hidden lg:flex w-full h-full justify-between items-end p-10 gap-15">
          {/* tasty section of food  */}
          <Tasty></Tasty>

          {/* ready in just 2 minute */}
          <MintueTwo></MintueTwo>
        </div>


        {/* black blob */}
          <Bowl></Bowl>      
      </div>
    </>
  );
};

export default HeroSection;
