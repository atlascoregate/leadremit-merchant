import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Image from "next/image";
import Testimonials from "@/components/Testimonials";
import { partners } from ".";

const TermsAndConditions = () => {
    return (
        <>
            <WebPageTitle title="Terms And Conditions | Sarepay Merchant Portal" />
            <div className="Poppins-Regular">
                <Header />
                <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
                    <div className="text-center">
                        <h1 className="text-5xl font-semibold leading-[60px] w-[800px]">Frequently Asked Questions</h1>
                        <p className="w-[577px] leading-7 pt-5">
                            <p className="w-[577px] leading-7 pt-5 text-center">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                            </p>
                        </p>
                    </div>
                </section>
                <section className="mx-20 my-20">
                    <div className="relative">
                        <input
                            type="text"
                            id="searchInput"
                            name="searchInput"
                            placeholder="Search"
                            className="border-0 h-[40px] w-full outline-none bg-[#F5F8FA] text-sm px-12 rounded-md"
                        />

                        <Image
                            src="/images/search.svg"
                            width={20}
                            height={20}
                            alt="Search Icon"
                            className="absolute top-[10px] left-3"
                        />
                    </div>                </section>
                <section className="flex justify-between items-center px-28 my-20">
                    <div className="grid grid-cols-3 gap-10">
                        {partners.map((partner) => (
                            <Image
                                key={partner.id}
                                src={partner.src}
                                width={partner.width}
                                height={partner.height}
                                alt={partner.alt}
                            />
                        ))}
                    </div>
                </section>
                <Testimonials />
                <Footer />
            </div>
        </>
    );
};

export default TermsAndConditions;
