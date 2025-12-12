// images
import WebLogo from "../images/logo-bookmark.svg";
import TwitterIcon from "../images/icon-twitter.svg";
import FacebookIcon from "../images/icon-facebook.svg";

const Footer = () => {
  return (
    <div className="mt-20">
      <div className="p-10 bg-blue-600 text-center flex flex-col items-center">
        <span className="block mb-10 max-sm:text-2xl text-white">
          35,000 + ALREADY JOINED
        </span>
        <h1 className="text-4xl max-sm:w-full w-[35%] font-semibold text-white mb-8">
          Stay up-to-date with what we're doing
        </h1>

        <div className="flex max-sm:flex-col flex-row max-sm:w-full justify-center gap-5">
          <input
            type="text"
            className="rounded-md text-black max-sm:py-4 py-2 px-5 bg-white outline-0 border-0"
            placeholder="Enter your email address"
          />
          <button className="rounded-md bg-red-400 text-white max-sm:py-4 py-2 px-5 hover:scale-95 duration-75 cursor-pointer">
            Contact Us
          </button>
        </div>
      </div>

      <div className="flex max-sm:flex-col flex-row justify-between py-8 px-20 bg-amber-600 text-white">
        <div className="flex max-sm:flex-col max-sm:items-center flex-row gap-10">
          <img
            src={WebLogo}
            alt="footer web log"
            className="max-sm:h-1/2 max-sm:w-[60%]"
          />
          <span className="opacity-75 hover:opacity-100 cursor-default uppercase tracking-wider">
            features
          </span>
          <span className="opacity-75 hover:opacity-100 cursor-default uppercase tracking-wider">
            pricing
          </span>
          <span className="opacity-75 hover:opacity-100 cursor-default uppercase tracking-wider">
            contact
          </span>
        </div>

        <div className="flex max-sm:justify-center max-sm:mt-10 max-sm:gap-12 gap-8">
          <img
            src={FacebookIcon}
            alt="facebook icon"
            className="hover:scale-105 duration-75 cursor-pointer"
          />
          <img
            src={TwitterIcon}
            alt="twitter icon"
            className="duration-75 hover:scale-105 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default Footer;
