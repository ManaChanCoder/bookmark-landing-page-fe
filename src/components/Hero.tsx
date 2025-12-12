import { useState } from "react";

// images
import IllustrationImg1 from "../images/illustration-features-tab-1.svg";
import IllustrationImg2 from "../images/illustration-features-tab-2.svg";
import IllustrationImg3 from "../images/illustration-features-tab-3.svg";

type HeroState = {
  id: number;
  label: string;
  isActive: boolean;

  image: string;
  title: string;
  desc: string;
};

const Hero = () => {
  const [heroLabel, setHeroLabel] = useState<HeroState[]>([
    {
      id: 1,
      label: "Simple Bookmarking",
      isActive: true,
      image: IllustrationImg1,
      title: "Bookmark in one click",
      desc: "Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.",
    },
    {
      id: 2,
      label: "Speedy Searching",
      isActive: false,
      image: IllustrationImg2,
      title: "Intelligent Search",
      desc: "Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.",
    },
    {
      id: 3,
      label: "Easy Sharing",
      isActive: false,
      image: IllustrationImg3,
      title: "Share your bookmarks",
      desc: "Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.",
    },
  ]);

  const handleActiveLabel = (id: number) => {
    const isActiveLabel = heroLabel.map((lab) => ({
      ...lab,
      isActive: lab.id === id,
    }));

    setHeroLabel(isActiveLabel);
  };

  return (
    <div className="max-sm:px-10 px-20 flex flex-col items-center py-20">
      <div className="flex flex-col items-center gap-5 text-center">
        <h1 className="text-4xl font-semibold">Features</h1>
        <p
          className="opacity-50 max-sm:w-full w-[60%]"
          onClick={() => handleActiveLabel(2)}
        >
          Our aim is to make it quick and easy for you to access your favourite
          websites. Your bookmarks sync between your devices so you can access
          them on the go.
        </p>

        <div className="flex w-full max-sm:flex-col max-sm:gap-5 flex-row justify-center">
          {heroLabel.map((lab) => (
            <button
              className={`px-10 border-b-3 pb-5 text-2xl outline-0 duration-75 h-20 cursor-pointer ${
                lab.isActive ? "border-red-400 border-b-6" : "border-gray-300"
              }`}
              key={lab.id}
              onClick={() => handleActiveLabel(lab.id)}
            >
              {lab.label}
            </button>
          ))}
        </div>
      </div>

      {heroLabel.map(
        (item) =>
          item.isActive && (
            <div
              className="flex max-sm:flex-col flex-row justify-center gap-10 items-center max-sm:mt-30 mt-20"
              key={item.id}
            >
              <img
                src={item.image}
                alt="image"
                className="max-sm:w-full w-1/2 h-[400px] relative z-50"
              />

              <div className="bg-blue-600 absolute max-sm:bottom-[-1273px] bottom-[-790px] left-0 max-sm:h-[367px] max-sm:w-[450px] h-[380px] w-[700px] rounded-tr-full rounded-br-full"></div>

              <div className="max-sm:w-full max-sm:mt-10 w-[40%]">
                <h3 className="font-semibold text-2xl mb-5">{item.title}</h3>
                <p className="opacity-50 mb-10">{item.desc}</p>
                <button className="rounded-sm bg-blue-600 text-white px-10 py-2 cursor-pointer hover:bg-blue-950 duration-75">
                  More Info
                </button>
              </div>
            </div>
          )
      )}
    </div>
  );
};

export default Hero;
