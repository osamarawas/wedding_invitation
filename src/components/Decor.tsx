import { FlowLine } from "@/components/FlowLine";

const petals = [
  { start: "6%", x: "24px", size: 14, delay: "0s", duration: "23s", opacity: 0.28 },
  { start: "18%", x: "-30px", size: 10, delay: "-6s", duration: "27s", opacity: 0.2 },
  { start: "74%", x: "18px", size: 16, delay: "-11s", duration: "25s", opacity: 0.24 },
  { start: "88%", x: "-22px", size: 11, delay: "-4s", duration: "21s", opacity: 0.18 },
  { start: "42%", x: "16px", size: 9, delay: "-16s", duration: "29s", opacity: 0.16 },
  { start: "58%", x: "-12px", size: 13, delay: "-9s", duration: "24s", opacity: 0.22 },
];

const motes = [
  { start: "12%", top: "18%", delay: "0s", duration: "9s" },
  { start: "80%", top: "28%", delay: "-3s", duration: "11s" },
  { start: "22%", top: "62%", delay: "-5s", duration: "10s" },
  { start: "70%", top: "74%", delay: "-2s", duration: "12s" },
  { start: "48%", top: "40%", delay: "-7s", duration: "13s" },
];

export function Decor() {
  return (
    <div className="decor" aria-hidden="true">
      <FlowLine />
      {petals.map((petal) => (
        <span
          key={`${petal.start}-${petal.delay}`}
          className="petal"
          style={{
            insetInlineStart: petal.start,
            ["--x" as string]: petal.x,
            width: petal.size,
            height: petal.size * 1.35,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            opacity: petal.opacity,
          }}
        />
      ))}
      {motes.map((mote) => (
        <span
          key={`${mote.start}-${mote.top}`}
          className="mote"
          style={{
            insetInlineStart: mote.start,
            top: mote.top,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  );
}
