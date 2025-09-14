import React from "react";
import "./Background.css";
import "animate.css";

const Background = () => {
  return (
    <section className="background max-w-full">
      <div className="overlay">
        <div className="content">
          <h2 className="text-white font-suwannaphum uppercase font-bold text-3xl sm:text-6xl lg:text-8xl">
            Delightech Co., Ltd
          </h2>
          <br />
          <br />
          <div className="w-max mx-auto">
            <h1 className="animate-typing overflow-hidden font-suwannaphum whitespace-nowrap border-r-2 border-r-white text-lg text-justify mt-2 p-2 text-white font-bold md:text-3xl lg:text-4xl lg:p-4 2xl:text-5xl 2xl:ml-5">
              Empowering Financial Access with AI & Blockchain
            </h1>
          </div>
          <span className="text-white font-suwannaphum text-md font-normal mt-4 sm:px-16 lg:text-lg lg:mt-5 xl:px-52 line-clamp-3">
            Leveraging FinTech and Core Banking expertise, we provide alternative credit scoring solutions that make financial services accessible, efficient, and secure for underserved communities.
          </span>
        </div>
      </div>
    </section>
  );
};

export default Background;
