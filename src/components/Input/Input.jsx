import React from "react";
import { Howl } from "howler";

function Input({ placeholder, names, setNames }) {
  const typeSound = new Howl({
    src: ["/Type.wav"],
    html5: true,
  });
  const playTypeSound = () => {
    typeSound.play();
  };
  return (
    <div>
      <input
        value={placeholder === "Romeo" ? names[0] : names[1]}
        onChange={(e) => {
          let newNames = [...names];
          newNames[placeholder === "Romeo" ? 0 : 1] = e.target.value;
          setNames(newNames);
          playTypeSound();
        }}
        placeholder={placeholder}
        className="h-[50px] w-fit rounded-[10px] outline-none border border-b-[#ffffffe2] bg-transparent text-center font-serif text-[30px] text-white transition-all duration-300 focus:text-[#ffcfdf]"
        type="text"
      />
    </div>
  );
}

export default Input;
