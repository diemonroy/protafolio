import { useScroll, useTransform, motion, useReducedMotion } from "framer-motion";

export function ParallaxBackdrop() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const y1 = useTransform(scrollY, [0, 2000], [0, reduce ? 0 : -120]);
  const y2 = useTransform(scrollY, [0, 2000], [0, reduce ? 0 : -60]);
  const y3 = useTransform(scrollY, [0, 3000], [0, reduce ? 0 : -180]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full"
        // subtle brand glow
      >
        <div
          className="w-full h-full"
          style={{
            background: "radial-gradient(circle, rgba(118,121,238,0.14), transparent 60%)",
            filter: "blur(20px)",
          }}
        />
      </motion.div>
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[40%] -right-40 w-[600px] h-[600px] rounded-full"
      >
        <div
          className="w-full h-full"
          style={{
            background: "radial-gradient(circle, rgba(155,119,237,0.12), transparent 60%)",
            filter: "blur(24px)",
          }}
        />
      </motion.div>
      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[-10%] left-[30%] w-[480px] h-[480px] rounded-full"
      >
        <div
          className="w-full h-full"
          style={{
            background: "radial-gradient(circle, rgba(118,121,238,0.10), transparent 60%)",
            filter: "blur(28px)",
          }}
        />
      </motion.div>
    </div>
  );
}
