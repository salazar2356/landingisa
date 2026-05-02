import clsx from "clsx";
import svgPaths from "./svg-32h5l4nb6q";
type HomeHelperProps = {
  additionalClassNames?: string;
};

function HomeHelper({ additionalClassNames = "" }: HomeHelperProps) {
  return (
    <div className={clsx("absolute flex items-center justify-center", additionalClassNames)}>
      <div className="-scale-y-96 flex-none h-[466.369px] rotate-[-129.93deg] skew-x-[-16.73deg] w-[459.603px]">
        <div className="relative size-full">
          <div className="absolute inset-[-62.22%_-63.14%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1039.98 1046.74">
              <g filter="url(#filter0_f_1_57)" id="Rectangle 7312" opacity="0.29">
                <path d={svgPaths.p32edc100} fill="var(--fill-0, #D6FF41)" />
                <path d={svgPaths.p32edc100} stroke="var(--stroke-0, #A8F25D)" strokeWidth="55.1061" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1046.74" id="filter0_f_1_57" width="1039.98" x="1.14441e-05" y="1.14441e-05">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feGaussianBlur result="effect1_foregroundBlur_1_57" stdDeviation="131.317" />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
type ComponentProps = {
  className?: string;
  property1?: "Default" | "Variant2" | "Variant3";
};

function Component({ className, property1 = "Default" }: ComponentProps) {
  const isVariant2OrVariant3 = ["Variant2", "Variant3"].includes(property1);
  const isVariant3 = property1 === "Variant3";
  return (
    <div className={className || "h-[56px] relative w-[449px]"}>
      <div className="absolute bg-[#e7e4e4] inset-0 opacity-23 rounded-[23px]" />
      {isVariant2OrVariant3 && <div className={`absolute bg-[#e7e4e4] opacity-23 rounded-[23px] ${isVariant3 ? "inset-[0_0_0_67.26%]" : "inset-[-1.79%_35.63%_1.79%_31.63%]"}`} />}
      <p className={`absolute font-["Plus_Jakarta_Sans:Bold",sans-serif] leading-[99.9000015258789%] not-italic text-[20px] text-center text-white ${isVariant2OrVariant3 ? "inset-[26.79%_38.53%_28.57%_34.74%]" : "inset-[26.79%_2.9%_28.57%_70.38%]"}`}>{isVariant2OrVariant3 ? "Projects" : "Contact"}</p>
      {property1 === "Default" && <div className="absolute bg-[#e7e4e4] inset-[0_67.26%_0_0] opacity-23 rounded-[23px]" />}
      {["Default", "Variant3"].includes(property1) && <p className={`absolute font-["Plus_Jakarta_Sans:Bold",sans-serif] leading-[99.9000015258789%] not-italic text-[20px] text-center text-white ${isVariant3 ? "inset-[26.79%_2.9%_28.57%_70.38%]" : "inset-[26.79%_38.53%_28.57%_34.74%]"}`}>{isVariant3 ? "Contact" : "Projects"}</p>}
      <div className="absolute contents inset-[26.79%_70.16%_28.57%_3.12%]">
        <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] inset-[26.79%_70.16%_28.57%_3.12%] leading-[99.9000015258789%] not-italic text-[20px] text-center text-white">Home</p>
      </div>
      {property1 === "Variant2" && <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] inset-[26.79%_2.9%_28.57%_70.38%] leading-[99.9000015258789%] not-italic text-[20px] text-center text-white">Contact</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-[#030018] relative size-full" data-name="Home">
      <div className="absolute bg-[#e7e4e4] h-[413px] left-[108px] opacity-23 rounded-[23px] top-[365px] w-[387px]" />
      <div className="absolute flex inset-[-16.02%_-20.58%_43.96%_61.88%] items-center justify-center">
        <div className="-scale-y-96 flex-none h-[559.282px] rotate-[-129.93deg] skew-x-[-16.73deg] w-[516.205px]">
          <div className="relative size-full">
            <div className="absolute inset-[-51.89%_-56.22%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1096.58 1139.65">
                <g filter="url(#filter0_f_1_59)" id="Rectangle 7311" opacity="0.29">
                  <path d={svgPaths.p3af02c00} fill="var(--fill-0, #D6FF41)" />
                  <path d={svgPaths.p3af02c00} stroke="var(--stroke-0, #A8F25D)" strokeWidth="55.1061" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1139.65" id="filter0_f_1_59" width="1096.58" x="1.14441e-05" y="1.14441e-05">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_59" stdDeviation="131.317" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <HomeHelper additionalClassNames="inset-[65.38%_68.2%_-28.09%_-18.45%]" />
      <HomeHelper additionalClassNames="inset-[5.73%_68.22%_31.56%_-18.47%]" />
      <div className="absolute contents inset-[8.19%_26.88%_77.13%_26.88%]">
        <p className="absolute font-['Plus_Jakarta_Sans:ExtraLight',sans-serif] inset-[8.19%_26.88%_77.13%_26.88%] leading-[99.9000015258789%] not-italic text-[121.829px] text-center text-white">DEV/UX</p>
      </div>
      <div className="absolute contents inset-[51.81%_3.82%_18.13%_36.81%] text-white">
        <p className="absolute font-['Plus_Jakarta_Sans:Bold',sans-serif] inset-[51.81%_22.28%_41.36%_36.81%] leading-[99.9000015258789%] not-italic text-[43.537px]">Hello!</p>
        <div className="absolute font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal inset-[58.48%_3.82%_18.13%_36.81%] leading-[0] text-[20px] whitespace-pre-wrap">
          <p className="mb-0">
            <span className="leading-[99.9000015258789%]">{`"I am an Interactive Media and Industrial Designer specializing in `}</span>
            <span className="font-['Plus_Jakarta_Sans:Bold',sans-serif] leading-[99.9000015258789%] not-italic">UX Design and Frontend Development</span>
            <span className="leading-[99.9000015258789%]">. I bridge the gap between physical intuition and digital systems by crafting experiences that are as functional as they are aesthetically professional.</span>
          </p>
          <p className="leading-[99.9000015258789%] mb-0">&nbsp;</p>
          <p>
            <span className="leading-[99.9000015258789%]">{`My process is rooted in `}</span>
            <span className="font-['Plus_Jakarta_Sans:Bold',sans-serif] leading-[99.9000015258789%] not-italic">user research and human-centered methodologies</span>
            <span className="leading-[99.9000015258789%]">{`, from conducting in-depth interviews to defining complex architectures. I don't just design interfaces; I build them. I specialize in developing high-impact web and mobile applications, translating research insights into clean, responsive Frontend code."`}</span>
          </p>
        </div>
      </div>
      <div className="absolute flex h-[591.341px] items-center justify-center left-[-316px] top-[-190px] w-[884.716px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[3.56deg]">
          <div className="h-[539.467px] relative w-[852.891px]">
            <div className="absolute inset-[-3.8%_-2.4%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 893.865 580.441">
                <path d={svgPaths.p3eeba4e0} id="Vector 2" opacity="0.08" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="40.9735" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Component className="absolute h-[56px] left-[495px] top-[261px] w-[449px]" />
    </div>
  );
}