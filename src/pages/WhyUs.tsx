import { WhyUsData } from "../data/whyus";

export default function WhyUs() {
  return (
    <section className="px-20 py-28 text-[#1e1e1e]">
      <div className="flex justify-center items-center">
        <h2 className="text-5xl font-bold pr-36">
          Why <br /> Choosing Us
        </h2>
        <ul className="flex gap-7">
          {WhyUsData.map((item) => (
            <li key={item.title} className="w-72 ">
              <h3 className="text-[#1e1e1e]/90 text-2xl font-bold mb-5">
                {item.title}
              </h3>
              <p className="text-[#1e1e1e]/80 mb-3.5 ">{item.description}</p>
              <a
                href="#"
                className="text-[#E58411] font-bold text-sm hover:underline"
              >
                More Info
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
