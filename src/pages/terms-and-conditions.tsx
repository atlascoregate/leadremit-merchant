import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Testimonials from "@/components/Testimonials";
import Link from "next/link";

const TermsAndConditions = () => {
    return (
        <>
            <WebPageTitle title="Terms And Conditions | Sarepay Merchant Portal" />
            <div className="Poppins-Regular">
                <Header />
                <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
                    <div className="text-center">
                        <h1 className="text-5xl font-semibold leading-[60px] w-[800px]">Terms And Conditions</h1>
                    </div>
                </section>
                <section className="px-20 py-20">
                    <div>
                        <h2 className="text-3xl Poppins-Semibold">1. Introduction</h2>
                        <p className="  pt-3">
                            These terms and conditions (“Terms”) govern your use of the Sarepay Fund Sending Application (&quot;Sarepay&quot;). The Terms also constitute a contract between you and Sarepay. By downloading, accessing, or
                            using Sarepay, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access or use Sarepay. If you are under eighteen (18) years of age, you may not use Sarepay.
                        </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold">2. Services</h2>
                        <p className="pt-3">
                            Sarepay is an application that enables users to send funds to recipients locally or internationally. Sarepay facilitates fund transfers between users and recipients through transfer channels and also allows users
                            to get virtual cards for online transactions.
                        </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold">3. User Registration</h2>
                        <h2 className="text-3xl Poppins-Semibold mt-5 mb-5">To use Sarepay</h2>
                        <ul>
                            <li>- You must register for an account and provide accurate and complete information.</li>

                            <li>- You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</li>

                            <li>- You agree to notify Sarepay immediately of any unauthorized use of your account or any other security breach</li>

                            <li>- In the process of verifying the information provided, we have the sole discretion to refuse any account opening application for any number of reasons without liability.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-3xl Poppins-Semibold mt-5 mb-5">Fund Transfers</h2>
                        <ul>
                            <li>- You may initiate fund transfers through Sarepay to another Sarepay user and to a NUBAN account using the send money feature.</li>

                            <li>- You are solely responsible for ensuring that the recipient information provided is accurate and up-to-date.</li>

                            <li>- Sarepay may impose limits on the amount and frequency of fund transfers.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-3xl Poppins-Semibold mt-5 mb-5">Fees and Charges</h2>
                        <ul>
                            <li>- Sarepay may charge fees for certain fund transfers and other services provided through the application.</li>

                            <li>- You agree to pay all applicable fees and charges associated with your use of Sarepay.</li>

                            <li>- Fee schedules and charges will be disclosed to you prior to initiating a fund transfer.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-3xl Poppins-Semibold mt-5 mb-5">Privacy Policy</h2>
                        <ul>
                            <li>- Your privacy is important to us. Our privacy policy available at https://uniswitchng.com explains the manner in which Sarepay collects, uses, and processes personal information.</li>

                            <li>- By using Sarepay, you consent to the collection, use, and disclosure of your personal information as described in our Privacy Policy.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-3xl Poppins-Semibold mt-5 mb-5">Prohibited Activities</h2>
                        <ul>
                            <li>- You agree not to use Sarepay for any unlawful or fraudulent purposes, including but not limited to money laundering, terrorist financing, or other illegal activities.</li>

                            <li>- You will not use Sarepay to transmit or facilitate any unauthorized or prohibited transactions.</li>

                            <li>- You will not use Sarepay to violate or infringe the rights of any other person, including the rights of other users.</li>
                            <li>- Sarepay reserves the right to block your account immediately without liability where it reasonably suspects that you are using the application for illegal activities..</li>
                        </ul>
                    </div>

                    <div className="mt-5">
                        <h2 className="text-3xl Poppins-Semibold mb-5">Limitation of Liability</h2>

                        <ul>
                            <li>
                                - To the fullest extent permitted by law, Sarepay shall not be liable for any direct, indirect, incidental, special, consequential, incidental, exemplary or punitive damages or any other damages whatsoever
                                arising out of or in connection with your use of Sarepay.
                            </li>

                            <li>- In no event shall our total liability to you exceed the amount paid by you, if any, for accessing or using Sarepay.</li>
                        </ul>
                    </div>

                    <div className="mt-5">
                        <h2 className="text-3xl Poppins-Semibold mb-5">Governing Law</h2>

                        <ul>
                            <li> - These Terms shall be governed by and construed in accordance with the laws of Nigeria without regard to its conflict of law principles.</li>

                            <li> - Any dispute arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Nigeria.</li>
                        </ul>
                    </div>

                    <div className="mt-5">
                        <h2 className="text-3xl Poppins-Semibold mb-5">Changes to Terms</h2>
                        <ul>
                            <li>- Sarepay reserves the right to modify or update these Terms at any time without prior notice. Any changes will be effective immediately upon posting.</li>

                            <li>- It is your responsibility to review these Terms periodically for changes. Your continued use of Sarepay after any modifications or updates constitutes acceptance of the revised terms and conditions. </li>
                        </ul>
                    </div>

                    <p className="mt-5">If you have any questions or concerns about these Terms, please contact us at  <a href="mailto:example@example.com" className="sarepayPrimary hover:underline">
                        hello@sarepay.com</a>    </p>            </section>

                <Testimonials />
                <Footer />
            </div>
        </>
    );
};

export default TermsAndConditions;
