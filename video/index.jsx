import React from "react";
import {
  AbsoluteFill,
  Composition,
  Sequence,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
  registerRoot,
} from "remotion";
const paper = "#f5ebd9",
  ink = "#151413",
  red = "#c32815";
const tear =
  "polygon(0 3%,20% 1%,40% 3%,55% 0,84% 2%,100% 0,99.6% 36%,100% 62%,99.5% 99%,82% 97%,42% 100%,30% 98%,0 100%,.4% 65%)";
function Strip({
  children,
  top,
  left = 78,
  angle = 0,
  delay = 0,
  color = paper,
  bg = ink,
  size = 43,
  headline = false,
  dir = 1,
}) {
  const frame = useCurrentFrame(),
    { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 17, stiffness: 165 } });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        whiteSpace: "nowrap",
        clipPath: tear,
        padding: headline ? "10px 24px" : "16px 23px",
        font: headline ? size + "px/1.14 Anton" : size + "px/1.25 Plex",
        background: bg,
        color,
        opacity: Math.min(1, s * 4),
        transform:
          "translateX(" +
          (1 - s) * dir * 260 +
          "px) rotate(" +
          (angle + (1 - s) * dir * 7) +
          "deg)",
      }}
    >
      {children}
    </div>
  );
}
function Cover({ end = false }) {
  const frame = useCurrentFrame(),
    { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15 } });
  return (
    <AbsoluteFill style={{ background: paper }}>
      <div
        style={{
          position: "absolute",
          width: 695,
          height: 453,
          top: 132,
          left: 564,
          overflow: "hidden",
          mixBlendMode: "multiply",
          transform: "translateY(" + (1 - s) * -400 + "px) rotate(" + (3 - frame * 0.04) + "deg)",
        }}
      >
        <Img style={{ width: "100%" }} src={staticFile("art.png")} />
      </div>
      <Strip top={66} size={30} angle={1} dir={-1}>
        AGENGIT / CASE 01
      </Strip>
      <Strip top={174} size={117} headline angle={-3} delay={3} dir={-1}>
        {end ? "TWO MORE" : "WHY FIVE"}
      </Strip>
      <Strip top={318} left={108} size={117} headline angle={1} delay={8} bg={red}>
        {end ? "ATTEMPTS." : "RETRIES?"}
      </Strip>
      <Strip top={490} size={42} delay={end ? 19 : 4} angle={-1} dir={-1}>
        {end ? "Codex changed 3 to 5." : "You asked for three."}
      </Strip>
    </AbsoluteFill>
  );
}
function Evidence({ n, title, command, first, second }) {
  return (
    <AbsoluteFill style={{ background: ink }}>
      <Strip top={57} size={28} angle={-1} bg={red} dir={-1}>
        AGENGIT / 0{n} · UPLOAD.JS
      </Strip>
      <Strip top={131} size={90} headline delay={3} angle={-1} color={ink} bg={paper}>
        {title}
      </Strip>
      <Strip top={290} size={42} delay={11} dir={-1} bg="transparent">
        $ {command}
      </Strip>
      <Strip
        top={395}
        left={94}
        size={42}
        delay={n === 3 ? 39 : 46}
        color={ink}
        bg={paper}
        angle={0.8}
      >
        {first}
      </Strip>
      <Strip
        top={490}
        left={121}
        size={44}
        delay={n === 1 ? 118 : n === 2 ? 110 : 75}
        bg={red}
        angle={-1.5}
        dir={-1}
      >
        {second}
      </Strip>
    </AbsoluteFill>
  );
}
function Rule() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: ((useCurrentFrame() + 1) / 720) * 100 + "%",
        height: 11,
        background: red,
      }}
    />
  );
}
function Film() {
  return (
    <AbsoluteFill>
      <style>
        {"@font-face{font-family:Anton;src:url(" +
          staticFile("anton-latin-400-normal.woff2") +
          ")}@font-face{font-family:Plex;src:url(" +
          staticFile("mono.woff2") +
          ")}"}
      </style>
      <Sequence name="The question" from={0} durationInFrames={138}>
        <Cover />
      </Sequence>
      <Sequence name="Recall" from={138} durationInFrames={174}>
        <Evidence
          n={1}
          title="FIND THE STEP"
          command="agit recall --path upload.js"
          first="Two prompts touched this file."
          second="1c6f3f7cf4a5 is the latest step."
        />
      </Sequence>
      <Sequence name="Show" from={312} durationInFrames={186}>
        <Evidence
          n={2}
          title="READ THE EXCHANGE"
          command="agit show --files 1c6f3f7cf4a5"
          first="YOU  Give flaky uploads two more attempts."
          second="CODEX  Set retries to 5."
        />
      </Sequence>
      <Sequence name="Diff" from={498} durationInFrames={132}>
        <Evidence
          n={3}
          title="CHECK THE DIFF"
          command="agit diff 1c6f3f7cf4a5 -- upload.js"
          first="− export const retries = 3;"
          second="+ export const retries = 5;"
        />
      </Sequence>
      <Sequence name="The answer" from={660} durationInFrames={138}>
        <Cover end />
      </Sequence>
      <Rule />
    </AbsoluteFill>
  );
}
const Root = () => (
  <Composition
    id="Retry"
    component={Film}
    durationInFrames={720}
    fps={30}
    width={1280}
    height={720}
  />
);
registerRoot(Root);
