import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import GettingStarted from "@/components/GettingStarted";
import Security from "@/components/Security"
import Payment from "@/components/Payment";
import JoinMerchant from "@/components/JoinMerchant";
import Other from "@/components/Other";
import Button from "@/components/button";


const FAQ = () => {
    const [selectedTopic, setSelectedTopic] = useState('GettingStarted');
    const handleLinkClick = (topic: any) => {
        setSelectedTopic(topic);
    };
    const isActive = (topic: string) => selectedTopic === topic ? 'sarepayPrimary' : 'text-[#808080]';
    const renderContent = () => {
        switch (selectedTopic) {
            case 'GettingStarted':
                return <GettingStarted />;
            case 'Security':
                return <Security />;
            case 'Payment':
                return <Payment />;
            case 'JoinMerchant':
                return <JoinMerchant />;
            case 'Other':
                return <Other />;
            default:
                return <div>Select a topic</div>;
        }
    };
    return (
        <>
            <WebPageTitle title="Frequently Asked Questions | Sarepay Merchant Portal" />
            <div className="Poppins-Regular">
                <Header />
                <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
                    <div className="text-center">
                        <h2 className="text-6xl Poppins-Semibold text-[#141516]">
                            Frequently Asked <br /> Questions</h2>
                        <p className="w-[577px] leading-7 pt-5">
                            <p className="w-[577px] leading-7 pt-5 text-center">
                                Get quick answers to common questions about SarePay’s services, features, and support. Find information on how to get started, troubleshoot issues, and make the most of our payment solutions.
                            </p>
                        </p>
                    </div>
                </section>
                <div className="mx-20 my-20">
                    {/* <section className="flex justify-between">
                        <div className="relative w-[90%]">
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
                        </div>
                        <Button
                            text="Search"
                            ariaLabel="Search Button"
                            className=""
                            small
                            primary
                        />
                    </section> */}
                    <section className="mt-5">
                        <h1 className="text-4xl mt-10 font-semibold leading-[60px] w-[800px]">Topic</h1>
                        <div className="flex justify-between mt-10">
                            <div className="w-[25%]">
                            <ul className="text-sm list-none leading-10 p-0 m-0">
                                    <Link href="#" onClick={() => handleLinkClick('GettingStarted')} className={`${isActive('GettingStarted')} font-semibold`}>
                                        <li>Getting Started</li>
                                    </Link>
                                    <Link href="#" onClick={() => handleLinkClick('Security')} className={`${isActive('Security')} font-semibold`}>
                                        <li>Security</li>
                                    </Link>
                                    <Link href="#" onClick={() => handleLinkClick('Payment')} className={`${isActive('Payment')} font-semibold`}>
                                        <li>Payment</li>
                                    </Link>
                                    <Link href="#" onClick={() => handleLinkClick('JoinMerchant')} className={`${isActive('JoinMerchant')} font-semibold`}>
                                        <li>Join Merchant</li>
                                    </Link>
                                    <Link href="#" onClick={() => handleLinkClick('Other')} className={`${isActive('Other')} font-semibold`}>
                                        <li>Other</li>
                                    </Link>
                                </ul>
                            </div>
                            <div className="w-[75%]">
                                {renderContent()}
                            </div>
                        </div>

                    </section>
                </div>
                <Footer />
            </div>
        </>
    );
};

export default FAQ;
