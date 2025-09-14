import React, { useEffect } from "react";
import { FaFacebook, FaGithub, FaTelegram } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import NarithImg from "../../assets/narith.jpg";
import AboutUsImg from "../../assets/AboutUs_content.jpg";

const AllAboutUs = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  // List of mentors
  const mentors = [
    {
      name: "Pon Channarith",
      role: "Full Stack Developer",
      description: "Mentor Web development student at RUPP",
      imgSrc: NarithImg,
      facebook: "https://www.facebook.com/",
      github: "https://github.com/",
      telegram: "https://t.me/",
    },
  ];

  return (
    <div className="w-full font-suwannaphum">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] sm:h-[500px] md:h-[550px] lg:h-[600px]">
        <img
          className="w-full h-full object-cover"
          src={AboutUsImg}
          alt="About STEM"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black bg-opacity-50 px-4 text-center">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold animate-pulse"
            data-aos="fade-down"
            data-aos-duration="1500"
          >
            About Us
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl">
            I am a passionate Full Stack Developer with experience building
            responsive and scalable web applications. I enjoy solving complex
            problems by designing efficient and user-friendly solutions across
            front-end and back-end systems. I am skilled in modern technologies
            including React, Next and Spring boot, and database management, with a focus on
            clean code and performance. My goal is to create impactful software
            that improves user experiences and solves real-world challenges
          </p>
        </div>
      </section>

      {/* Mentors Section */}
      <section className="flex flex-wrap justify-center gap-6 mt-10 px-4 sm:px-6 lg:px-8">
        {mentors.map((mentor, index) => (
          <PersonCard key={index} {...mentor} />
        ))}
      </section>
    </div>
  );
};

// Redesigned PersonCard
const PersonCard = ({
  name,
  role,
  description,
  imgSrc,
  facebook,
  github,
  telegram,
}) => (
  <div
    className="w-full max-w-[300px] text-center py-6 px-6 bg-gradient-to-tr from-blue-500 to-indigo-600 shadow-lg rounded-3xl transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
    data-aos="fade-up"
    data-aos-duration="1500"
  >
    {/* Profile Image */}
    <div className="flex justify-center items-center mb-4">
      <div className="rounded-full p-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500">
        <img
          src={imgSrc}
          alt={`${name} photo`}
          className="w-32 h-32 rounded-full object-cover border-2 border-white shadow-inner"
        />
      </div>
    </div>

    {/* Name & Role */}
    <h3 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-1 drop-shadow-md">
      {name}
    </h3>
    <h4 className="text-yellow-300 text-md md:text-lg lg:text-xl mb-3 font-semibold">
      {role}
    </h4>

    {/* Description */}
    {description && (
      <p className="text-gray-200 text-sm md:text-base lg:text-lg mb-3">
        {description}
      </p>
    )}

    {/* Social Icons */}
    <ul className="flex justify-center gap-5 mt-3 text-white text-xl">
      {facebook && (
        <a
          href={facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-yellow-400 transition-transform transform hover:scale-125"
        >
          <FaFacebook />
        </a>
      )}
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-yellow-400 transition-transform transform hover:scale-125"
        >
          <FaGithub />
        </a>
      )}
      {telegram && (
        <a
          href={telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-yellow-400 transition-transform transform hover:scale-125"
        >
          <FaTelegram />
        </a>
      )}
    </ul>
  </div>
);

export default AllAboutUs;
