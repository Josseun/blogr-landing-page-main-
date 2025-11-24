import React from "react";
import Nav from "./Nav";

function Desktop() {
  return (
    <>
      <div>
        <div className="lg:block ssm:hidden">
          <div
            className="w-full h-full flex flex-col bg-Red-500 bg-size-[2600px_2600px]
 bg-[url('./assets/images/bg-pattern-intro-desktop.svg')] bg-no-repeat bg-position-[25px] rounded-bl-[70px]"
          >
            <div className="">
              <div>
                <Nav />
              </div>
              <div className="w-full h-full flex-col text-white flex justify-between gap-8 py-40 items-center">
                <div className="text-7xl">A modern publishing platform</div>
                <div className="text-xl">
                  Grow your audience and build your online brand
                </div>
                <div className="flex gap-10">
                  <button className=" outline-2 py-2 px-5 rounded-3xl text-lg font-bold font-ubuntu-reg tracking-wide bg-white text-Red-500 cursor-pointer hover:text-white hover:bg-[#FF91A4] hover:outline-0">
                    Start For Free
                  </button>
                  <button className=" outline-2 py-2 px-5 rounded-3xl text-lg font-bold font-ubuntu-reg tracking-wide  cursor-pointer hover:bg-white hover:outline-0 hover:text-Red-500">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Mobile() {
  return (
    <>
      <div>
        <div className="lg:hidden ssm:block">
          <div
            className="w-full h-full flex flex-col bg-Red-400
 bg-[url('./assets/images/bg-pattern-intro-mobile.svg')] bg-no-repeat rounded-bl-[100px]"
            style={{
              backgroundPositionX: "40%",
              backgroundPositionY: "45%",
              backgroundSize: "600%",
            }}
          >
            <div className="w-full h-screen flex flex-col">
              <div className="pb-45">
                <Nav />
              </div>
              <div className="w-full flex flex-col gap-10 justify-center items-center">
                <div className="w-80 text-center tracking-normal space-x-10 text-4xl font-bold text-white font-overpass-reg">
                  <div>A modern publishing platform</div>
                </div>
                <div className="text-2xl text-center text-white">
                  Grow your audience and build your online brand
                </div>
                <div className="flex gap-10">
                  <button className="py-3 px-5 rounded-3xl text-lg font-bold font-ubuntu-reg tracking-wide bg-white text-Red-500 cursor-pointer active:text-white active:bg-[#FF91A4] active:outline-0">
                    Start For Free
                  </button>
                  <button className=" outline-2 py-3 px-5 rounded-3xl text-lg font-bold text-white font-ubuntu-reg tracking-wide  cursor-pointer active:bg-white active:outline-0 active:text-Red-500">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <>
      <div>
        <Desktop />
        <Mobile />
      </div>
    </>
  );
}

export default Hero;
