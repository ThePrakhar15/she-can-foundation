import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
          alt="Women Empowerment"
        />
      </motion.div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>
          Empowering Women.
          <br />
          Enabling Futures.
        </h1>

        <p>
          She Can Foundation supports women through education,
          skill development, and community empowerment.
        </p>

        <button>Join Us</button>
      </motion.div>

    </section>
  );
}

export default Hero;