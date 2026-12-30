import { motion } from "framer-motion";

const SingleMarquee = ({ items }) => {
  return (
    <div className="w-full h-[10vh] md:h-1/2 flex relative overflow-hidden">

      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ ease: "linear", duration: 7, repeat: Infinity }}
        className="mr-[2px] flex h-full flex-shrink-0"
        style={{ minWidth: "calc(100% + 2px)" }}
      >
        {items.map((item, index) => (
          <img
            key={`a-${index}`}
            src={`${item.path}/${item.name}.${item.format}`}
            className="h-[100%] md:h-[80%] lg:h-[90%] object-contain mr-6"
            alt=""
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{ ease: "linear", duration: 7, repeat: Infinity }}
        className="ml-[2px] flex h-full flex-shrink-0"
        style={{ minWidth: "calc(100% + 2px)" }}
      >
        {items.map((item, index) => (
          <img
            key={`b-${index}`}
            src={`${item.path}/${item.name}.${item.format}`}
            className="h-[100%] md:h-[80%] lg:h-[90%] object-contain mr-6"
            alt=""
          />
        ))}
      </motion.div>


    </div>
  );
};

export default SingleMarquee;
