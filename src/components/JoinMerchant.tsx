import { useState } from 'react';

interface JoinMerchantItem {
  question: string;
  answer: string;
}

const faqs: JoinMerchantItem[] = [
  {
    question: "What is SarePay?",
    answer: "SarePay is a payment solution provider that enables businesses to make and accept fast, seamless, and secure payments both locally and globally."
  },
  {
    question: "How do I sign up on SarePay?",
    answer: "To sign up on SarePay, visit our website and follow the registration process to create an account."
  },
  {
    question: "How to Install this App?",
    answer: "To install the app, go to the App Store or Google Play Store, search for SarePay, and follow the instructions to download and install."
  },
  {
    question: "How does SarePay ensure the security of transactions?",
    answer: "SarePay employs advanced encryption and fraud detection technologies to protect your financial data. We are also fully licensed by the Central Bank of Nigeria (CBN), ensuring compliance with all regulatory standards."
  },
  {
    question: "What types of businesses can use SarePay?",
    answer: "SarePay can be used by a wide range of businesses including retail, e-commerce, hospitality, and more."
  },
  {
    question: "What are the transaction rates for using SarePay?",
    answer: "Our transaction rates are competitive and vary based on the volume and type of transactions. Please visit our website for detailed pricing."
  },
  {
    question: "How do I integrate SarePay with my existing systems?",
    answer: "Integration with SarePay is straightforward. We provide comprehensive documentation and support to help you integrate our payment solutions with your existing systems."
  }
];

const JoinMerchant: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      {faqs.map((faq, index) => (
        <div key={index} className="mb-4 bg-[#F5F8FA]">
          <button
            className="w-full text-left flex justify-between items-center p-4 focus:outline-none"
            onClick={() => toggleFAQ(index)}
          >
            <h6 className="font-bold">{faq.question}</h6>
            <svg
              className={`w-6 h-6 transition-transform transform ${
                openIndex === index ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {openIndex === index && (
            <div className="p-4 text-[#808080]">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default JoinMerchant;
