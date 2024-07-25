import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Image from "next/image";
import Testimonials from "@/components/Testimonials";
import { partners } from ".";

const Careers = () => {
    return (
        <>
            <WebPageTitle title="Careers | Sarepay Merchant Portal" />
            <div className="Poppins-Regular">
                <Header />
                <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
                    <div className="text-center">
                        <h1 className="text-5xl font-semibold leading-[60px] w-[800px]">Careers</h1>
                    </div>
                </section>
                <section className="flex items-start justify-center gap-14 py-20 px-14 xl:px-4">
                </section>
                <Testimonials />
                <Footer />
            </div>
        </>
    );
};

export default Careers;
