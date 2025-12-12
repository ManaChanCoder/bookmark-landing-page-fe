// images
import GoogleIcon from "../images/logo-chrome.svg";
import FirefoxIcon from "../images/logo-firefox.svg";
import OperaIcon from "../images/logo-opera.svg";
import DotImg from "../images/bg-dots.svg";

type ExtensionState = {
  id: number;
  image: string;
  title: string;
  subTitle: string;
};

const Extension = () => {
  const extensionDesc: ExtensionState[] = [
    {
      id: 1,
      image: GoogleIcon,
      title: "Add to Chrome",
      subTitle: "Minimum version 62",
    },
    {
      id: 2,
      image: FirefoxIcon,
      title: "Add to Firefox",
      subTitle: "Minimum version 55",
    },
    {
      id: 3,
      image: OperaIcon,
      title: "Add to Opera",
      subTitle: "Minimum version 46",
    },
  ];

  return (
    <div className="max-sm:px-10 py-15 px-20 ">
      <div className="flex flex-col gap-15 items-center">
        <div className="text-center flex flex-col items-center">
          <h3 className="font-semibold text-4xl mb-5">
            Download the extension
          </h3>
          <p className="opacity-50 max-sm:w-full w-[60%]">
            We;ve got more browsers in the pipeline. Please do let us know if
            you've got a favourite you'd like us to prioritize.
          </p>
        </div>

        <div className="flex max-sm:flex-col max-sm:items-center flex-row justify-center items-start max-sm:gap-10 gap-5">
          {extensionDesc.map((state) => (
            <div
              className={`max-sm:px-15 p-5 shadow-lg rounded-sm flex flex-col gap-3 items-center ${
                state.id === 2 ? "max-sm:mt-0 mt-15" : ""
              } ${state.id === 3 ? "max-sm:mt-0 mt-30" : ""}`}
              key={state.id}
            >
              <img src={state.image} alt="browser icon" />
              <h2 className="font-semibold">{state.title}</h2>
              <span className="block opacity-50">{state.subTitle}</span>

              <img src={DotImg} alt="dot image" className="my-5" />
              <button className="bg-blue-600 text-white py-2 px-10 cursor-pointer hover:scale-95 duration-75">
                Add & Install Extension
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Extension;
