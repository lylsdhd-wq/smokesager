import { ALL, cook, split } from "./foley.js";
onmessage = ({ data }) => {
  const clips = split(data);
  for (const key of ALL) {
    const wave = cook(key, clips);
    postMessage([key, wave], [wave.buffer]);
  }
  close();
};
