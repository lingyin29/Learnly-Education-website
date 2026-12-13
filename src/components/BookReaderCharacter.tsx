import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";
export default function BookReaderCharacter({
  isExcited,
}: {
  isExcited: boolean;
}) {
  const bridge = useRef<SVGCircleElement>(null),
    spring = { stiffness: 210, damping: 22 },
    x = useSpring(0, spring),
    y = useSpring(0, spring),
    tilt = useSpring(0, spring);
  const [blink, close] = useState(false),
    [click, pop] = useState(false),
    fun = isExcited || click,
    reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let last = 0,
      timer: number;
    function look(dx: number, dy: number) {
      const a = Math.atan2(dy, dx),
        k = Math.min(1, Math.hypot(dx, dy) / 80);
      x.set(Math.cos(a) * 5 * k);
      y.set(Math.sin(a) * 5 * k);
      tilt.set(Math.cos(a) * 3 * k);
    }
    function move(e: PointerEvent) {
      const r = bridge.current?.getBoundingClientRect();
      if (r) {
        last = Date.now();
        look(e.clientX - r.left, e.clientY - r.top);
      }
    }
    function schedule() {
      timer = window.setTimeout(
        () => {
          close(true);
          timer = window.setTimeout(() => {
            close(false);
            if (Math.random() < 0.24) {
              timer = window.setTimeout(() => {
                close(true);
                timer = window.setTimeout(() => {
                  close(false);
                  schedule();
                }, 100);
              }, 170);
            } else schedule();
          }, 125);
        },
        3000 + Math.random() * 3000,
      );
    }
    schedule();
    look(-100, -45);
    const idle = setInterval(() => {
      if (Date.now() - last > 4500)
        look(Math.random() * 200 - 100, Math.random() * 200 - 80);
    }, 2400);
    window.addEventListener("pointermove", move);
    return () => {
      clearTimeout(timer);
      clearInterval(idle);
      window.removeEventListener("pointermove", move);
    };
  }, [reduce, x, y, tilt]);
  useEffect(() => {
    if (fun && !reduce) {
      close(true);
      const id = setTimeout(() => close(false), 100);
      return () => {
        clearTimeout(id);
        close(false);
      };
    }
  }, [fun, reduce]);
  const timeout = useRef<number>(0);
  useEffect(() => () => clearTimeout(timeout.current), []);
  return (
    <button
      className="reader"
      aria-label="Cheer with the Learnly reader"
      onClick={() => {
        pop(true);
        clearTimeout(timeout.current);
        timeout.current = window.setTimeout(() => pop(false), 1900);
      }}
    >
      {fun && (
        <motion.span initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
          ✦ Let's build!
        </motion.span>
      )}
      <svg
        viewBox="0 0 260 250"
        fill="#ffbd87"
        stroke="#0F172A"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <radialGradient id="glow">
            <stop stopColor="#fbbf24" stopOpacity=".65" />
            <stop offset="1" stopColor="#FDBA74" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="skin" x2="0" y2="1">
            <stop stopColor="#ffaa75" />
            <stop offset=".65" stopColor="#ffd29e" />
            <stop offset="1" stopColor="#ffdd85" />
          </linearGradient>
          {[99, 161].map((cx) => (
            <clipPath key={cx} id={"eye" + cx}>
              <ellipse cx={cx} cy="113" rx="16" ry="20" />
            </clipPath>
          ))}
        </defs>
        <path fill="#ff943e" d="M34 227Q22 185 79 157H181Q233 178 227 227Z" />
        <motion.g style={{ rotate: tilt, transformOrigin: "50% 70%" }}>
          <path
            fill="#292230"
            d="M57 126Q29 120 40 92Q14 70 45 54Q41 27 75 31Q86 2 119 17Q142 -2 163 23Q199 13 204 48Q237 53 222 83Q242 110 205 129Z"
          />
          <path d="M74 112C38 82 32 143 74 139M186 110C222 84 228 145 186 139" />
          <path
            fill="url(#skin)"
            d="M61 94Q60 42 127 45Q202 39 199 103L196 129C189 183 72 188 63 130Z"
          />
          <path
            fill="#292230"
            d="M55 108Q19 73 52 55C55 30 84 38 90 29Q99 10 128 21Q152 6 171 31C208 27 226 74 200 108Q185 102 183 69C173 95 139 80 141 61C120 93 95 78 103 59Q91 82 73 76Q75 103 55 108Z"
            stroke="none"
          />
          <path
            fill="none"
            d="M60 107Q74 100 73 76Q91 82 103 59C95 78 120 93 141 61C139 80 173 95 183 69Q185 102 200 108M113 17Q110 5 101 5M115 17Q115 7 126 4"
          />
          <path
            fill="none"
            stroke="#564454"
            strokeWidth="6"
            d="M61 51Q65 44 77 45M91 40Q99 28 109 31M156 37Q166 34 171 42"
          />
          {[99, 161].map((cx) => (
            <g key={cx}>
              <ellipse
                cx={cx + (cx === 99 ? -19 : 19)}
                cy="137"
                rx="12"
                ry="6"
                fill="#ff8872"
                stroke="none"
              />
              <motion.path
                animate={{ y: fun ? -7 : 0 }}
                d={"M" + (cx - 10) + " 85q9 -7 19 -2"}
                fill="none"
                strokeWidth="5"
              />
              <motion.g
                animate={{ scaleY: blink ? 0.06 : 1 }}
                transition={{ duration: 0.075 }}
                style={{ transformOrigin: "center" }}
              >
                <ellipse
                  cx={cx}
                  cy="113"
                  rx="16"
                  ry="20"
                  fill="white"
                  strokeWidth="3"
                />
                <g clipPath={"url(#eye" + cx + ")"}>
                  <motion.g style={{ x, y }} stroke="none">
                    <circle
                      cx={cx}
                      cy="113"
                      r={fun ? 13 : 10.7}
                      fill="#0F172A"
                    />
                    <circle cx={cx - 3} cy="108" r="3.6" fill="white" />
                    <circle cx={cx + 5} cy="117" r="1.6" fill="white" />
                  </motion.g>
                </g>
              </motion.g>
            </g>
          ))}
          <circle ref={bridge} cx="130" cy="115" r="1" opacity="0" />
          <path
            d="M128 118q-7 7 3 7"
            fill="none"
            stroke="#c56341"
            strokeWidth="2.5"
          />
          <path
            d="M116 135Q130 142 144 135C140 157 120 157 116 135Z"
            fill="#622838"
          />
          <path
            d="M122 146q7 -5 16 0q-7 8 -16 0"
            stroke="none"
            fill="#ff8079"
          />
        </motion.g>
        <motion.g
          animate={reduce ? {} : { y: [0, -2, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <ellipse
            cx="130"
            cy="163"
            rx="59"
            ry="14"
            stroke="none"
            fill="url(#glow)"
          />
          <path
            d="M40 156Q88 149 130 174Q167 151 220 156L210 220L130 236L46 220Z"
            fill="#fffde6"
          />
          <path
            d="M130 179Q87 159 32 161L42 231Q92 228 130 244Q169 228 218 231L228 161Q177 159 130 179Z"
            fill="#EA580C"
          />
          <path d="M130 181V240" strokeWidth="7" stroke="#C2410C" />
          <path d="M130 181V240" strokeWidth="2" />
          <path
            d="M175 190l10 -5v16l-10 5 -10 -5v-16Z"
            fill="#0F172A"
            stroke="none"
          />
          {[false, true].map((r) => (
            <g
              key={String(r)}
              transform={r ? "translate(260 0) scale(-1 1)" : ""}
            >
              <path d="M28 187C16 187 13 201 19 215Q24 228 44 222Q55 219 49 211Q60 206 54 199Q62 188 43 187Q39 170 30 180Z" />
              <path
                d="M43 187l-7 2M54 199l-15 1M49 211l-9 1"
                fill="none"
                strokeWidth="2.4"
              />
            </g>
          ))}
        </motion.g>
        <path
          d="M19 119l4 12 10 4 -10 4 -4 12 -4 -12 -10 -4 10 -4Z"
          fill="#ffcb32"
          strokeWidth="2.5"
        />
        <path d="M225 31l11 -13M235 44l17 -4M209 19l3 -12" strokeWidth="4" />
      </svg>
    </button>
  );
}
