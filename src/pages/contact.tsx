import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Icon from "@/components/icon";

const Contact = () => {
  return (
    <>
      <WebPageTitle title="Contact Us | Sarepay Merchant Portal" />
      <div className="Poppins-Regular">
        <Header />

        <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-3xl md:text-5xl font-semibold md:leading-[60px] w-full md:w-[703px]">
              Get in Touch with Us
            </h1>
            <p className="pt-5 md:w-[577px] py-3 md:leading-7">
              At SarePay, we value your questions and feedback. Whether you need
              assistance, have a query, or want to learn more about our
              services, our team is ready to
            </p>
          </div>
        </section>

        <section className="flex justify-between items-center px-4 py-4 md:px-28 md:my-20">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="bg-primary px-4 py-4 md:px-20 md:py-14 rounded-lg w-[350px] md:w-[579px]">
              <form className="flex flex-col">
                <label className="text-white text-sm pb-1">First Name</label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="rounded-md bg-white border-none outline-none p-4"
                />

                <label className="text-white text-sm pt-6 pb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  className="rounded-md bg-white border-none outline-none p-4"
                />

                <label className="text-white text-sm pt-6 pb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="rounded-md bg-white border-none outline-none p-4"
                />

                <label className="text-white text-sm pt-6 pb-1">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  cols={50}
                  className="rounded-md outline-none border-none p-4"
                  placeholder="Enter your message here..."
                ></textarea>
                <button className="border border-white hover:bg-white font-semibold hover:text-primary h-[48px] mt-9 text-white rounded-md text-sm cursor-pointer px-10">
                  Send Message
                </button>
              </form>
            </div>
            <div className="">
              <h1 className="text-5xl Poppins-Semibold">Contact Us</h1>
              <p className="w-full md:w-[597px] pt-7 text-[#808080]">
                SarePay&apos;s sales and support teams are always ready to
                answer your questions, discuss our products and platforms, and
                provide assistance. Send us a message we will get back to you as
                soon as possible.
              </p>
              <ul className="pt-7 leading-7">
                <li className="flex items-center gap-5">
                  <Icon name="location" />
                  <div>
                    <h6 className="text-2xl font-semibold">Head Office</h6>
                    <p className="text-[#808080]">G4 Moore road, Yaba, Lagos</p>
                  </div>
                </li>
                <li className="flex items-center gap-5 py-7">
                  <Icon name="mail" />
                  <div>
                    <h6 className="text-2xl font-semibold">Our Email</h6>
                    <a
                      href="mailto:support@sarepay.com"
                      className="text-[#808080] undero"
                    >
                      support@sarepay.com
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-5">
                  <Icon name="phone" />
                  <div>
                    <h6 className="text-2xl font-semibold">Call Center</h6>
                    <p className="text-[#808080]">+234 903 848 3773</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
};

export default Contact;
