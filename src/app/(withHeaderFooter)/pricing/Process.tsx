"use client";
import dynamic from "next/dynamic";
import Image, { StaticImageData } from "next/image";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

const options2 = {
  items: 2,
  loop: true,
  dots: true,
  margin: 10,
  responsiveClass: true,
  autoplay: true,
  smartSpeed: 3000,
  autoplayTimeout: 4000,
  autoplayHoverPause: false,
  responsive: {
    0: {
      items: 1,
    },
    600: {
      items: 2,
    },
    1000: {
      items: 1.5,
      loop: true,
    },
    1200: {
      items: 2.2,
      loop: true,
    },
  },
};

interface StepItem {
  ProcessImg: string | StaticImageData;
  title: string;
  description: string;
}

const Process = ({ ProcessSteps }: { ProcessSteps: StepItem[] }) => {
  return (
    <div className="w-full relative">
      <OwlCarousel className="owl-theme" {...options2}>
        {ProcessSteps.map((item, index) => (
          <div
            className="w-full rounded-lg border border-Border bg-white p-6 min-h-[390px] relative"
            key={index}
          >
            <div className="w-full min-h-[200px] flex items-center justify-center mx-auto">
              <Image
                src={item.ProcessImg}
                width={200}
                height={200}
                alt={item.title}
                className="max-w-[200px] h-auto object-contain"
              />
            </div>
            <div className="text-center mt-5">
              <h2 className="text-green text-font22 font-extrabold mb-2 capitalize">
                {item.title}
              </h2>
              <p className="text-font16 font-normal text-darkText text-center line-clamp-3">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </OwlCarousel>
    </div>
  );
};

export default Process;
