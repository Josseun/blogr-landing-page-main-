// import React, { useState } from "react";
import LogoImg from "../assets/images/logo.svg";
import { IoIosArrowDown } from "react-icons/io";
import HamburgerIcon from "../assets/images/icon-hamburger.svg";
import CloseIcon from "../assets/images/icon-close.svg";

import { useState } from "react";

function Nav() {
  function DesktopLayout() {
    return (
      <div className="lg:block ssm:hidden md:hidden">
        <div className="w-full flex justify-between items-center text-white px-20 pt-10">
          <div className="flex gap-20">
            <div>
              <img src={LogoImg} alt="" />
            </div>

            <div className="flex items-center gap-15 ">
              <div className="relative group">
                <button className="flex items-center gap-1 w-full text-lg font-normal font-overpass-reg hover:border-b-2 cursor-pointer">
                  Product
                  <IoIosArrowDown
                    className="text-white font-bold transition-transform duration-300
            group-hover:rotate-180"
                  />
                </button>
                <div className="flex flex-col text-Gray-600 font-ubuntu-reg font-bold justify-center items-start rounded-2xl gap-5 p-10 absolute top-10 left-0 bg-white w-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Overview
                  </div>
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Pricing
                  </div>
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Marketplace
                  </div>
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Features
                  </div>
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Integrations
                  </div>
                </div>
              </div>

              <div className="relative group">
                <button className="flex items-center gap-1 w-full text-lg font-normal font-overpass-reg hover:border-b-2 cursor-pointer group">
                  Company
                  <IoIosArrowDown
                    className="text-white font-bold transition-transform duration-300
            group-hover:rotate-180"
                  />
                </button>
                <div className="flex flex-col text-Gray-600 font-ubuntu-reg font-bold justify-center items-start rounded-2xl gap-5 p-10 absolute top-10 left-0 bg-white w-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="hover:text-Gray-900 cursor-pointer">
                    About
                  </div>
                  <div className="hover:text-Gray-900 cursor-pointer">Team</div>
                  <div className="hover:text-Gray-900 cursor-pointer">Blog</div>
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Careers
                  </div>
                </div>
              </div>

              <div className="relative group">
                <button className="flex items-center gap-1 w-full text-lg font-normal font-overpass-reg hover:border-b-2 cursor-pointer group">
                  Connect
                  <IoIosArrowDown
                    className="text-white font-bold transition-transform duration-300
            group-hover:rotate-180"
                  />
                </button>
                <div className="flex flex-col text-Gray-600 font-ubuntu-reg font-bold justify-center items-start rounded-2xl gap-5 p-10 absolute top-10 left-0 bg-white w-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Contact
                  </div>
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Newsletter
                  </div>
                  <div className="hover:text-Gray-900 cursor-pointer">
                    Linkedin
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-10">
            <button className="px-8 py-2 font-bold rounded-3xl cursor-pointer hover:text-white hover:bg-[#FF91A4] ">
              Login
            </button>
            <button className="bg-white px-8 py-2 text-Red-500 font-bold rounded-3xl text-lg font-ubuntu-reg cursor-pointer hover:text-white hover:bg-[#FF91A4] ">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    );
  }

  function MobileLayout() {
    const [toggle, setToggle] = useState(true);

    return (
      <>
        <div className="ssm:block lg:hidden">
          <div className="w-full flex justify-between items-center text-white px-5 pt-8">
            <div className="w-full flex items-center justify-between gap-20">
              <div>
                <img src={LogoImg} alt="" />
              </div>
              <div>
                {toggle ? (
                  <img
                    src={HamburgerIcon}
                    onClick={() => setToggle(false)}
                    alt=""
                  />
                ) : (
                  <img src={CloseIcon} onClick={() => setToggle(true)} alt="" />
                )}

                {toggle ? (
                  <div></div>
                ) : (
                  <div className="absolute w-90 h-100 p-20 text-Blue left-6 top-30 bg-white rounded-3xl">
                    <div className="flex flex-col items-center justify-center gap-10">
                      <div className="flex items-center justify-center h-full flex-col gap-5 ">
                        <div className="relative group">
                          <button
                            onClick={() => setToggle(false)}
                            className="flex gap-1 items-center justify-center w-full text-2xl font-bold font-overpass-reg cursor-pointer"
                          >
                            Product
                            <IoIosArrowDown
                              className="text-Red-400 font-bold transition-transform duration-300
            active:rotate-180"
                            />
                          </button>
                          {/* <div className="flex flex-col text-Gray-600 font-ubuntu-reg font-bold justify-center items-start rounded-2xl gap-5 p-5 bg-gray-300 w-50">
                              <div className="flex gap-1 w-full font-bold font-overpass-reg active:text-Gray-900 cursor-pointer">
                                Overview
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Pricing
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Marketplace
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Features
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Integrations
                              </div>
                            </div> */}
                        </div>

                        <div className="relative group">
                          <button className="flex gap-1 items-center justify-center w-full text-2xl font-bold font-overpass-reg cursor-pointer">
                            Company
                            <IoIosArrowDown
                              className={`text-Red-400 font-bold ${
                                toggle
                                  ? ""
                                  : " transition-transform duration-300 active:rotate-180"
                              }`}
                            />
                          </button>
                          {/* <div className="flex flex-col text-Gray-600 font-ubuntu-reg font-bold justify-center items-start rounded-2xl gap-5 p-10 absolute top-10 left-0 bg-white w-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                              <div className="hover:text-Gray-900 cursor-pointer">
                                About
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Team
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Blog
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Careers
                              </div>
                            </div> */}
                        </div>

                        <div className="relative group">
                          <button className="flex gap-1 items-center justify-center w-full text-2xl font-bold font-overpass-reg cursor-pointer">
                            Connect
                            <IoIosArrowDown
                              className="text-Red-400 font-bold transition-transform duration-300
            active:rotate-180"
                            />
                          </button>
                          {/* <div className="flex flex-col text-Gray-600 font-ubuntu-reg font-bold justify-center items-start rounded-2xl gap-5 p-10 absolute top-10 left-0 bg-white w-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Contact
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Newsletter
                              </div>
                              <div className="hover:text-Gray-900 cursor-pointer">
                                Linkedin
                              </div>
                            </div> */}
                        </div>
                      </div>
                      <div className="flex flex-col gap-4">
                        <button className="flex items-center justify-center w-full text-2xl font-bold font-overpass-reg cursor-pointer">
                          Login
                        </button>
                        <button className="flex items-center justify-center w-full text-2xl font-bold font-overpass-reg cursor-pointer text-white bg-linear-30 px-14 py-4 rounded-4xl from-0% from-Orange-300 to-50% to-Red-550">
                          Sign Up
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div>
        <DesktopLayout />
        <MobileLayout />
      </div>
    </>
  );
}

export default Nav;
