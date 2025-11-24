import React from "react";
import Img1 from "../assets/images/illustration-editor-desktop.svg";
import Img2 from "../assets/images/illustration-editor-mobile.svg";

function Designed() {
  function DesktopLayout() {
    return (
      <>
        <div className="w-full h-full p-20 lg:block ssm:hidden md:hidden">
          <div className="text-3xl flex items-center justify-center font-overpass-reg font-bold text-Blue">
            Designed for the future
          </div>
          <div className="flex w-full">
            <div className="w-1/2 flex flex-col items-center gap-10 justify-center text-Blue font-overpass-reg">
              <div className="w-full max-w-150 flex flex-col gap-10">
                <div className="font-bold text-2xl">
                  Introducing an extensible editor
                </div>
                <div className="w-140 text-lg">
                  Blogr features an exceedingly intuitive interface which lets
                  you focus on one thing: creating content. The editor supports
                  management of multiple blogs and allows easy manipulation of
                  embeds such as images, videos, and Markdown. Extensibility
                  with plugins and themes provide easy ways to add functionality
                  or change the looks of a blog.
                </div>
              </div>
              <div className="w-full max-w-150 flex flex-col gap-10">
                <div className="font-bold text-2xl">
                  Robust content management
                </div>
                <div className="w-140 text-lg">
                  Flexible content management enables users to easily move
                  through posts. Increase the usability of your blog by adding
                  customized categories, sections, format, or flow. With this
                  functionality, you’re in full control.
                </div>
              </div>
            </div>
            <div className="w-1/2 flex flex-col items-center justify-center">
              <img src={Img1} alt="" />
            </div>
          </div>
        </div>
      </>
    );
  }

    function MobileLayout() {
    return (
      <>
        <div className="w-full h-full px-10 lghidden: ssm:block">
          <div className="text-2xl flex flex-col items-center justify-center font-overpass-reg font-bold text-Blue">
            Designed for the future
          </div>
          <div className="flex flex-col w-full">
             <div className="w-full py-15 items-center justify-center">
              <img src={Img2} width={500} alt="" />
            </div>
            <div className="flex flex-col items-center gap-10 justify-center text-Blue font-overpass-reg">
              <div className="w-full max-w-100 flex flex-col gap-10">
                <div className="font-bold text-3xl text-center">
                  Introducing an extensible editor
                </div>
                <div className="text-center text-lg">
                  Blogr features an exceedingly intuitive interface which lets
                  you focus on one thing: creating content. The editor supports
                  management of multiple blogs and allows easy manipulation of
                  embeds such as images, videos, and Markdown. Extensibility
                  with plugins and themes provide easy ways to add functionality
                  or change the looks of a blog.
                </div>
              </div>
              <div className="w-full flex flex-col gap-10">
                <div className="font-bold text-3xl text-center">
                  Robust content management
                </div>
                <div className="text-lg text-center">
                  Flexible content management enables users to easily move
                  through posts. Increase the usability of your blog by adding
                  customized categories, sections, format, or flow. With this
                  functionality, you’re in full control.
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div>
      <DesktopLayout />
      <MobileLayout />
    </div>
  );
}

export default Designed;
