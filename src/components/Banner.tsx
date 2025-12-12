// images
import HeroImg from "../images/illustration-hero.svg";

const Banner = () => {
  const bannerBtn: [string, string] = ["Get in on Chrome", "Get it on Firefox"];

  return (
    <div className="max-sm:px-10 px-30 py-10 flex max-sm:flex-col max-sm:gap-15 flex-row justify-between items-center w-full">
      <div className="max-sm:w-full w-1/2 max-sm:order-2 max-sm:text-center">
        <h1 className="font-semibold text-5xl mb-5">
          A Simple Bookmark Manager
        </h1>
        <p className="opacity-50 mb-10 max-sm:w-full w-[75%]">
          A clean and simple interface to organize your favourite websites. Open
          a new browser tab and see your sites load instantly. Try it for free.
        </p>

        <div className="flex max-sm:justify-center gap-5">
          {bannerBtn.map((btn, i) => (
            <button
              className={`cursor-pointer shadow-lg rounded-sm px-5 w-[180px] h-[40px] duration-75 ${
                i === 0
                  ? "bg-blue-600 text-white hover:bg-white hover:border hover:border-blue-600 hover:text-blue-600"
                  : "text-black hover:border"
              }`}
              key={i}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      <div className="max-sm:w-full w-1/2 relative max-sm:order-1">
        <img src={HeroImg} alt="hero images" className="z-50 relative" />

        <div className="bg-blue-600 rounded-l-full z-0 rounded-bl-full absolute max-sm:bottom-[0] bottom-[-30px] right-[-120px] max-sm:h-[210px] max-sm:w-[440px] h-[330px] w-[550px]"></div>
      </div>
    </div>
  );
};

export default Banner;
