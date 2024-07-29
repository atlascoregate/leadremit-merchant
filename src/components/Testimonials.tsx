import Image from "next/image";
import Icon from "./icon";

const testimonials = [
  {
    id: 1,
    quote:
      "SarePay has revolutionized our payment processing. The integration was seamless, and our transactions have never been more secure.",
    // image: "/images/tayo-avatar.svg",
    name: "Opeoluwa Duntoye",
    date: "2 November 2023",
    background: "#164988",
    color: "#C5E9FB",
    quote_color: "#E1E8F1",
  },
  {
    id: 2,
    quote:
      "Partnering with SarePay has been one of our best decisions. Their reliable and regulated payment solutions give us and our customers peace of mind.",
    // image: "/images/emma-avatar.svg",
    name: "Akindele Philips",
    date: "29 August 2023",
    background: "#F5F8FA",
    color: "#1C192D",
    quote_color: "#000",
  },
  {
    id: 3,
    quote:
      "SarePay's exceptional transaction rates have helped us save significantly while maintaining top-notch service quality, making our payment processing both cost-effective and highly efficient.",
    // image: "/images/azeez-avatar.svg",
    name: "Abosede Adajah",
    date: "22 May 2024",
    background: "#F1FAFF",
    color: "#1C192D",
    quote_color: "#000",
  },
];
const Testimonials = () => {
  return (
    <section className="testimonials-section flex flex-col pt-20 pb-28">
      <div className="w-full md:w-[649px] mx-auto">
        <p className="font-semibold text-2xl md:text-4xl text-center flex justify-center md:leading-[50px]">
          Testimonials from Satisfied SarePay Users
        </p>
      </div>

      <div className="grid md:grid-cols-3  items-center gap-5 px-16 xl:px-36 pt-14">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className={`p-10 rounded-lg ${
              testimonial.id === 1
                ? "text-white bg-[#164988]"
                : testimonial.id === 2
                ? "bg-[#F5F8FA]"
                : "bg-[#F1FAFF]"
            }`}
          >
            <Icon name="open-quote" color={testimonial.quote_color} />
            <p className="py-4">{testimonial.quote}</p>

            <Icon
              name="close-quote"
              color={testimonial.quote_color}
              className="flex justify-end"
            />

            <div className="flex items-center gap-5 mt-10">
              {/* <Image
                src={testimonial.image}
                alt="Profile Picture"
                width={60}
                height={60}
                className="rounded-full"
                priority
              /> */}
              <div>
                <p className="Poppins-Semibold">{testimonial.name}</p>
                <p className="text-xs pt-1">{testimonial.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
