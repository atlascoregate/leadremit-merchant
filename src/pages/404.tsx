import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Testimonials from "@/components/Testimonials";
import router, { useRouter } from "next/router";
import Image from "next/image";

const Page404 = () => {
    const router = useRouter();

    const handleGoBack = () => {
        router.back();
    };
    return (
        <>
            <WebPageTitle title="Developers | Sarepay Merchant Portal" />
            <div className="Poppins-Regular">
                <Header />
                <section className="mx-20 my-60 flex justify-center">
                    <div>
                        <div>
                            <Image
                                src="/images/404.svg"
                                alt="404 Images"
                                width={800}
                                height={800}
                                priority
                            />
                        </div>
                        <div className="text-center mt-20">
                        <h1 className="font-bold text-6xl">404 - Page Not Found</h1>
                        <p className="pt-5">Sorry, the page you are looking for does not exist.</p>
                        </div>
                        <div className="flex justify-center mt-5 underline cursor" onClick={handleGoBack}>
                            <Image
                                src="/images/back-arrow.svg"
                                alt="404 Images"
                                width={20}
                                height={20}
                                priority
                            />
                            <span className="">Go Home</span>
                        </div>
                    </div>
                </section>
                <Testimonials />
                <Footer />
            </div>
        </>
    );
};

export default Page404;
