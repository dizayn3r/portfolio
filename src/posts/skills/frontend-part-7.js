const post = {
    blocks: [
        { type: "p", text: "Good animation answers a question: where did this come from, and where did it go? Framer Motion (now published as Motion) makes that possible in React with very little code." },

        { type: "h2", text: "The three you'll use most" },
        { type: "code", lang: "jsx", code: `import { AnimatePresence, motion } from "framer-motion";

function Toasts({ toasts }) {
  return (
    <ul>
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.li
            key={toast.id}
            layout                          // slides when neighbours leave
            initial={{ opacity: 0, y: 16 }} // enter from
            animate={{ opacity: 1, y: 0 }}  // rest at
            exit={{ opacity: 0, x: 40 }}    // leave to
          >
            {toast.text}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}` },
        { type: "p", text: "React removes elements immediately. AnimatePresence keeps them in the page until their exit animation ends, and it needs a stable key to know which one left." },

        { type: "h2", text: "Staggered lists with variants" },
        { type: "code", lang: "jsx", code: `const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const Cards = ({ cards }) => (
  <motion.div variants={list} initial="hidden" whileInView="visible" viewport={{ once: true }}>
    {cards.map((card) => (
      <motion.article key={card.id} variants={item}>{card.title}</motion.article>
    ))}
  </motion.div>
);` },

        { type: "h2", text: "The invisible card bug" },
        { type: "p", text: "The example above has a trap. With once set to true, the parent animates a single time. If you add cards later, for example with a \"Show more\" button, they can stay at opacity 0: present in the page, but invisible." },
        { type: "p", text: "The fix is to let each card animate itself:" },
        { type: "code", lang: "jsx", code: `<motion.article
  key={card.id}
  variants={item}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {card.title}
</motion.article>` },
        { type: "p", text: "Test for visibility, not only for the number of elements. A test that counts cards passes while users see nothing." },

        { type: "h2", text: "Keep it smooth" },
        { type: "ul", items: [
            ["Animate transform and opacity", "the browser can do these without recalculating the layout."],
            ["Avoid animating width, height and top", "use the layout prop instead."],
            ["Keep it short", "about 150 to 300 milliseconds for interface feedback."],
        ] },

        { type: "h2", text: "Respect reduced motion" },
        { type: "p", text: "Some people feel unwell when things move on screen. One wrapper honours their system setting:" },
        { type: "code", lang: "jsx", code: `<MotionConfig reducedMotion="user">
  <App />
</MotionConfig>` },

        { type: "h2", text: "When CSS is enough" },
        { type: "p", text: "Hover effects, colour changes and simple fades don't need a library. Use Framer Motion for exits, layout changes, gestures and sequences." },
    ],
};

export default post;
