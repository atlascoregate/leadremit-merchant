import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Image from "next/image";
import Testimonials from "@/components/Testimonials";
import Link from "next/link";
import { partners } from ".";

const PrivacyPolicy = () => {
    return (
        <>
            <WebPageTitle title="Privacy Policy | Sarepay Merchant Portal" />
            <div className="Poppins-Regular">
                <Header />
                <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
                    <div className="text-center">
                        <h1 className="text-5xl font-semibold leading-[60px] w-[800px]">Privacy Policy</h1>
                    </div>
                </section>
                <section className="px-20 py-20">
                    <div>
                        <h2 className="text-3xl Poppins-Semibold">
                            1. Introduction
                        </h2>
                        <p className="  pt-3">
                            This privacy policy tells you about the information we collect from you when you use
                            our website. In collecting this information, we are acting as a data controller and, by
                            law, we are required to provide you with information about us, about why and how we
                            use your data, and about the rights you have over your data.
                        </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold">
                            1.1 Who are we?
                        </h2>
                        <p className="  pt-3">
                            We are Uniswitch Technology Limited. Our address is 41 Industrial Avenue, Sabo
                            Yaba. You can contact us by post at the above address, by email at <Link href="/#">help@uniswitchng.com</Link> or by telephone 08033792075.
                        </p>
                        <p className="mt-5 Poppins-Semibold">
                            The contact details of our Data Protection Officer are:<br />
                            Name: Adedoyin Adeboye<br />
                            Email Address: Adedoyin@uniswitchng.com<br />
                            Postal Address: 41 Industrial Avenue, Sabo Yaba<br />
                            Telephone Number: 08166799571
                        </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold">
                            1.2 When you submit an enquiry via our website                        </h2>
                        <p className="pt-5">
                            When you submit an enquiry via our website, we ask you for your name, contact
                            telephone number and email address.</p>
                        <p className="pt-5">
                            We use this information to respond to your query, including providing you with any
                            requested information about our products and services. We may also email you
                            several times after your enquiry in order to follow up on your interest and ensure that
                            we have answered your it to your satisfaction. We will do this based on our legitimate
                            interest in providing accurate information prior to a sale.</p>
                        <p className="pt-5">
                            Users enquiries are stored in our database and also sent as an email notification to
                            registered customer support emails.</p>
                        <p className="pt-5">
                            We do not use the information you provide to make any automated decisions that
                            might affect you.</p>
                        <p className="pt-5">
                            We keep enquiry emails for two years, after which they are securely archived and
                            kept for seven years, when we delete them. CRM records are kept for three years
                            after the last contact with you.
                        </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold">
                            1.3 When you purchase a product from our website                        </h2>
                        <p className="pt-5">
                            When you purchase products from us online, we ask you for your name, address,
                            contact telephone number, email address and debit card information. We also record
                            your IP (Internet Protocol) address, which is the address of your computer on the
                            Internet. </p>
                        <p className="pt-5">
                            We will use your information to verify your debit card details for your purchase,
                            process your order and to send you your products. We will also send you a receipt via
                            email and we may use your telephone number to contact you regarding your
                            purchase.</p>
                        <p className="pt-5">
                            We require this information in order to process your payment, deliver your products or
                            services and fulfil our contract with you. </p>
                        <p className="pt-5">
                            Your information is stored on our website and on our cloud server. Your debit card
                            details are passed to a third-party payment processor which is based in Nigeria and
                            with whom we have a contractual agreement which provides effective safeguards for
                            your information. We do not retain your debit card information.
                            We do not use the information you provide to make any automated decisions that
                            might affect you. </p>
                        <p className="pt-5">
                            We can reuse the authorization token gotten after a successful card charging to re-
                            charge a card for a service that requires periodic recurring payments.
                            We keep your order information for an indefinite period, as the licenses we sell for our
                            products are renewed. </p>
                        <h6 className="Poppins-Semibold pt-5">  Consent - based signups </h6>
                        <p className="pt-5">
                            The personal data collected include: Name, Email address, Phone Number </p>
                        <p className="pt-5">
                            The purpose of this transaction is to onboard users to our platform/services </p>
                        <p className="pt-5">
                            The lawful basis used is consensual agreement. </p>
                        <p className="pt-5">
                            Personal data collected could be shared with third-party service providers. </p>
                        <p className="pt-5">
                            The personal data is stored in our cloud hosted database. </p>

                        <p className="pt-5">
                            No automated decisions are made on the data. </p>
                        <p className="pt-5">
                            The retention policy for personal user data is indefinite. </p>

                        <p className="pt-5">
                            Online Tools </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold">
                            1.4 Your rights as a data subject                        </h2>
                        <p className="pt-5">
                            By law, you can ask us what information we hold about you, and you can ask us to
                            correct it if it is inaccurate. If we have asked for your consent to process your personal
                            data, you may withdraw that consent at any time. </p>
                        <p className="pt-5">
                            If we are processing your personal data for reasons of consent or to fulfil a contract,
                            you can ask us to give you a copy of the information in a machine-readable format so
                            that you can transfer it to another provider. </p>
                        <p className="pt-5">
                            If we are processing your personal data for reasons of consent or legitimate interest,
                            you can request that your data be erased. </p>
                        <p className="pt-5">
                            You have the right to ask us to stop using your information for a period of time if you
                            believe we are not doing so lawfully. </p>
                        <p className="pt-5">
                            Finally, in some circumstances you can ask us not to reach decisions affecting you
                            using automated processing or profiling. </p>
                        <p className="pt-5">
                            To submit a request regarding your personal data by email, post or telephone, please
                            use the contact information provided above in the Who Are We section of this policy.
                        </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold">
                            1.5 Your right to complain</h2>
                        <p className="pt-5">
                            If you have a complaint about our use of your information, we would prefer you to
                            contact us directly in the first instance so that we can address your complaint. </p>
                        <p className="pt-5"> However, you can also contact the Nigeria Data Protection Commission via their
                            website at ndpb.gov.ng or write to them at: </p>
                        <p className="mt-5 Poppins-Semibold">     Nigeria Data Protection Bureau <br />
                            No, 5 Donau Crescent <br />
                            Off Amazon Street,<br />
                            Maitama Abuja, <br />
                            Nigeria.
                        </p>
                    </div>
                    <div className="mt-10">
                        <h2 className="text-3xl Poppins-Semibold  ">
                            1.6 Updates to this privacy policy</h2>
                        <p className="pt-5">
                            We regularly review and, if appropriate, update this privacy policy from time to time,
                            and as our services and use of personal data evolves. If we want to make use of your
                            personal data in a way that we have not previously identified, we will contact you to
                            provide information about this and, if necessary, to ask for your consent.</p>
                        <p className="pt-5">  We will update the version number and date of this document each time it is changed.
                        </p>
                    </div>
                </section>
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

export default PrivacyPolicy;
