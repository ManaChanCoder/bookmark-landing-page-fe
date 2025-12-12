import { useState } from "react";

// images

import ArrowIcon from "../images/icon-arrow.svg";

type AccordionState = {
  id: number;
  title: string;
  desc: string;
  icon: string;
  isActive: boolean;
};

const Accordion = () => {
  const [accordionInfo, setAccordionInfo] = useState<AccordionState[]>([
    {
      id: 1,
      title: "What is Bookmark?",
      desc: "A bookmark is a feature found in every web browser—such as Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari—that allows you to save a webpage so you can open it again quickly and easily in the future. Instead of searching for the website every time or typing the full URL, a bookmark stores the link for you with just one click. Bookmarks work like a digital version of marking a page in a physical book. When you place a bookmark in a book, it helps you return to the exact page you left off. In the same way, a browser bookmark helps you return to a specific webpage whenever you need it.",
      icon: ArrowIcon,
      isActive: false,
    },
    {
      id: 2,
      title: "How can i request a new browser?",
      desc: "Requesting a new browser depends on the situation you are in. Since a browser is a software used to access the internet, you normally don’t “request” one unless you are in a workplace, school, or using a shared computer. Here are the common ways you can request or get a new browser.",
      icon: ArrowIcon,
      isActive: false,
    },
    {
      id: 3,
      title: "Is there a mobile app?",
      desc: "Yes, there is a mobile app. Most popular web browsers, such as Google Chrome, Mozilla Firefox, Microsoft Edge, Opera, Brave, and Safari, have mobile versions available for both Android and iOS devices. These apps allow users to browse the internet, save bookmarks, and even sync their browsing data across multiple devices for a seamless experience. You can download them directly from the App Store for iPhone or the Google Play Store for Android.",
      icon: ArrowIcon,
      isActive: false,
    },
  ]);

  const handleActiveInfo = (id: number) => {
    const isActiveInfo = accordionInfo.map((item) => ({
      ...item,
      isActive: item.id === id ? !item.isActive : false,
    }));
    setAccordionInfo(isActiveInfo);
  };

  return (
    <div className="max-sm:px-10 px-20 py-10 flex justify-center">
      <div className="flex flex-col max-sm:w-full w-[70%]">
        <div className="flex flex-col items-center mb-10">
          <h1 className="font-semibold text-4xl mb-5">
            Frequently Asked Questions
          </h1>
          <p className="max-sm:w-full w-1/2 text-center opacity-50">
            Here are some of our FAQs. If you havea ny other questions you'd
            like answered please feel free to email us.
          </p>
        </div>

        {accordionInfo.map((item) => (
          <div className="" key={item.id}>
            <hr className="" />
            <div className={`flex flex-row justify-between items-center my-3`}>
              <button
                className="hover:text-red-400 duration-75 cursor-pointer text-2xl"
                onClick={() => handleActiveInfo(item.id)}
              >
                {item.title}
              </button>
              <img
                src={item.icon}
                alt="icon image"
                className={`mr-5 cursor-pointer duration-500 ${
                  item.isActive ? "rotate-180" : ""
                }`}
                onClick={() => handleActiveInfo(item.id)}
              />
            </div>
            {item.id === 3 && <hr className="" />}

            <div
              className={`duration-500 transition-all overflow-hidden ${
                item.isActive ? "max-h-[300px]" : "max-h-0"
              }`}
            >
              <p className="pb-3 px-3 opacity-75">{item.desc}</p>
            </div>
          </div>
        ))}

        <div className="flex justify-center mt-10">
          <button className="bg-blue-600 hover:scale-105 duration-75 cursor-pointer text-white rounded-sm px-10 py-2">
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
