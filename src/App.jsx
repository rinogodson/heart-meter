import React from "react";
import { GaugeComponent } from "react-gauge-component";
import ConfettiExplosion from "react-confetti-explosion";

import { Howl } from "howler";

import Input from "./components/Input/Input";
function App() {
  const guageSound = new Howl({
    volume: 1,
    src: ["/Guage.wav"],
    html5: true,
  });
  const playGuageSound = () => {
    guageSound.play();
  };

  const [love, setLove] = React.useState(0);
  const [names, setNames] = React.useState(["", ""]);
  const [emoji, setEmoji] = React.useState("❤️");
  const [isExploding, setIsExploding] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const [supportText, setSupportText] = React.useState(
    "Enter names and click to calculate the bond.",
  );

  return (
    <div className="flex flex-col items-center text-center">
      {isExploding && (
        <ConfettiExplosion duration={3000} particleCount={love * 2} />
      )}

      <GaugeComponent
        className="mb-[30px] w-[400px] font-mono"
        value={love}
        type="radial"
        labels={{
          tickLabels: {
            type: "inner",
            ticks: [
              { value: 20 },
              { value: 40 },
              { value: 60 },
              { value: 80 },
              { value: 100 },
            ],
          },
        }}
        arc={{
          colorArray: ["#050291", "#ff0077"],
          subArcs: [
            { limit: 20 },
            { limit: 40 },
            { limit: 60 },
            { limit: 80 },
            { limit: 100 },
          ],
          padding: 0.02,
          width: 0.3,
        }}
        pointer={{
          elastic: true,
          animationDelay: 0,
          color: "#fff",
        }}
      />
      <h1 className="mb-10 max-w-[60ch] font-mono text-sm text-white">
        {supportText}
      </h1>
      <div className="flex h-full w-full flex-col items-center justify-center gap-[30px]">
        <Input placeholder="Romeo" names={names} setNames={setNames} />
        <Input placeholder="Juliet" names={names} setNames={setNames} />
      </div>

      <button
        className="mt-[60px] flex h-[100px] w-[100px] animate-calcbt cursor-pointer items-center justify-center rounded-full bg-[#f8c0f0] font-mono text-[40px] text-white shadow-[inset_0px_0px_20px_#ba0057] transition-all duration-300 ease-in-out hover:scale-110 active:scale-90"
        onClick={() => {
          const sortedNames = [...names].sort();
          setLove(heart(sortedNames[0], sortedNames[1]));
          let text = showEmoji(heart(sortedNames[0], sortedNames[1]));
          setEmoji(text[0]);
          setSupportText(text[1]);
          setIsExploding(true);
          playGuageSound();
          setTimeout(() => {
            setIsExploding(false);
            setEmoji("❤️");
          }, 3000);
        }}
      >
        {emoji}
      </button>
      <button
        className="absolute bottom-[18px] font-mono font-bold text-[#c808fd]"
        onClick={() => setIsModalOpen(true)}
      >
        Algorithm Used
      </button>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="max-h-[80vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#fd0887] bg-[#170012] p-6 text-left font-mono text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#fd0887]">
                The Algorithm
              </h2>
              <button
                className="cursor-pointer text-2xl leading-none text-white hover:text-[#fd0887]"
                onClick={() => setIsModalOpen(false)}
              >
                ×
              </button>
            </div>
            <p className="mb-4 text-sm text-white/80">
              A playful method that estimates compatibility between two names.
              For entertainment only, kinda like FLAMES but more advanced.
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-sm">
              <li>Write both names side by side, alphabetically ordered.</li>
              <li>Merge the two names into a single string.</li>
              <li>Count the occurrences of each letter (A-Z).</li>
              <li>
                List the counts sequentially to form a frequency string, e.g.
                "312".
              </li>
              <li>
                Iteratively sum adjacent digits until a two-digit number
                remains.
              </li>
              <li>
                The final two-digit number is the compatibility percentage.
              </li>
            </ol>
            <div className="mt-4 rounded-xl bg-white/5 p-3 text-xs">
              <p className="mb-2 font-bold text-[#f8c0f0]">Example</p>
              <p>Alice + Bob → AliceBob</p>
              <p>Counts: A1 B2 C1 E1 I1 L1 O1 → "1211111"</p>
              <p>Reduce adjacent digits until "71" remains.</p>
              <p className="mt-1 text-[#fd0887]">
                Compatibility Percentage: 71%
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

function adder(arr) {
  if (arr.length <= 2) {
    let reStr = arr.join("");
    reStr = reStr === "99" ? 100 : reStr;
    console.log(reStr);
    return reStr;
  } else {
    let len = arr.length;
    let Narr = [];
    for (let i = 0; i < Math.floor(len / 2); i++) {
      let sum = arr[i] + arr[len - 1 - i];
      if (sum / 10 >= 1) {
        Narr.push(Math.floor(sum / 10));
        Narr.push(sum % 10);
      } else {
        Narr.push(sum);
      }
    }
    if (len % 2 !== 0) {
      let middle = arr[Math.floor(len / 2)];
      if (middle / 10 >= 1) {
        Narr.push(middle % 10);
        Narr.push(middle - (middle % 10) * 10);
      } else {
        Narr.push(middle);
      }
    }
    return adder(Narr);
  }
}

function heart(str1, str2) {
  let arr = [
    ["A", 0],
    ["B", 0],
    ["C", 0],
    ["D", 0],
    ["E", 0],
    ["F", 0],
    ["G", 0],
    ["H", 0],
    ["I", 0],
    ["J", 0],
    ["K", 0],
    ["L", 0],
    ["M", 0],
    ["N", 0],
    ["O", 0],
    ["P", 0],
    ["Q", 0],
    ["R", 0],
    ["S", 0],
    ["T", 0],
    ["U", 0],
    ["V", 0],
    ["W", 0],
    ["X", 0],
    ["Y", 0],
    ["Z", 0],
  ];

  let str = str1.concat(str2);
  str = str.toUpperCase();
  str = str.replaceAll(/\s/g, "");

  for (let i = 0; i < str.length; i++) {
    switch (str[i].toLowerCase()) {
      case "a":
        arr[0][1]++;
        break;
      case "b":
        arr[1][1]++;
        break;
      case "c":
        arr[2][1]++;
        break;
      case "d":
        arr[3][1]++;
        break;
      case "e":
        arr[4][1]++;
        break;
      case "f":
        arr[5][1]++;
        break;
      case "g":
        arr[6][1]++;
        break;
      case "h":
        arr[7][1]++;
        break;
      case "i":
        arr[8][1]++;
        break;
      case "j":
        arr[9][1]++;
        break;
      case "k":
        arr[10][1]++;
        break;
      case "l":
        arr[11][1]++;
        break;
      case "m":
        arr[12][1]++;
        break;
      case "n":
        arr[13][1]++;
        break;
      case "o":
        arr[14][1]++;
        break;
      case "p":
        arr[15][1]++;
        break;
      case "q":
        arr[16][1]++;
        break;
      case "r":
        arr[17][1]++;
        break;
      case "s":
        arr[18][1]++;
        break;
      case "t":
        arr[19][1]++;
        break;
      case "u":
        arr[20][1]++;
        break;
      case "v":
        arr[21][1]++;
        break;
      case "w":
        arr[22][1]++;
        break;
      case "x":
        arr[23][1]++;
        break;
      case "y":
        arr[24][1]++;
        break;
      case "z":
        arr[25][1]++;
        break;
      default:
        console.log("No Special Characters or numbers.");
        break;
    }
  }

  arr = arr.filter((char) => char[1] !== 0);
  console.log(arr);
  let strSet = new Set(str);
  strSet = Array.from(strSet);

  arr = arr.sort((a, b) => {
    return strSet.indexOf(a[0]) - strSet.indexOf(b[0]);
  });

  for (let i = 0; i < arr.length; i++) {
    arr[i] = arr[i][1];
  }

  arr = adder(arr);
  return arr;
}
function showEmoji(res) {
  if (res < 10) {
    return ["😤", "Don't worry you're just neutral, not enemies!"];
  } else if (res < 25) {
    return ["😐", "You have a mild connection."];
  } else if (res < 50) {
    return ["🤧", "There's some bond, but it needs work."];
  } else if (res < 70) {
    return ["🤝", "You have a good bond."];
  } else if (res < 80) {
    return ["❤️‍🩹", "Your bond is strong."];
  } else if (res < 100) {
    return ["💗", "You have a very strong bond."];
  } else {
    return ["💖", "You are soulmates!"];
  }
}
