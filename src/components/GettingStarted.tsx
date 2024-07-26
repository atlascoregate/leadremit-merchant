import { useState } from 'react';

interface GettingStartedItem {
  question: string;
  answer: string;
}

const faqs: GettingStartedItem[] = [
  {
    question: "What is SarePay?",
    answer: "SarePay is a payment solution provider that enables businesses to make and accept fast, seamless, and secure payments both locally and globally."
  },
  {
    question: "How do I sign up on SarePay?",
    answer: "Signing up on SarePay is simple. Visit our website, click on the 'Sign Up' button, and follow the registration instructions. You'll need to provide some basic information about your business."
  },
  {
    question: "How does SarePay ensure the security of transactions?",
    answer: "SarePay employs advanced encryption and fraud detection technologies to protect your financial data. We are also fully licensed by the Central Bank of Nigeria (CBN), ensuring compliance with all regulatory standards."
  },
  {
    question: "What types of businesses can use SarePay?",
    answer: "SarePay is designed for a wide range of businesses, including starter businesses, registered businesses, and Nonprofits. Our solutions are versatile and scalable to meet various business needs."
  },
  {
    question: "What are the transaction rates for using SarePay?",
    answer: "SarePay offers competitive transaction rates that ensure cost-effectiveness without compromising on service quality."
  },
  {
    question: "How do I integrate SarePay with my existing systems?",
    answer: "Integrating SarePay is quick and easy. We provide comprehensive documentation and support to guide you through the process. Our one-click integration ensures a smooth setup so you can start processing payments immediately."
  },
  {
    question: "What customer support options are available?",
    answer: "SarePay offers 24/7 customer support to assist you with any queries or issues. You can reach our support team via email."
  },
  {
    question: "How do I monitor my transactions?",
    answer: "SarePay provides a real-time analytics dashboard where you can monitor all your transactions. You will also receive real-time notifications for every transaction, helping you stay informed about your payment activities."
  },
  {
    question: "How does SarePay handle payment disputes?",
    answer: "In the event of a payment dispute, SarePay’s support team will work with you and the relevant parties to resolve the issue promptly and fairly. Our goal is to ensure a smooth and transparent resolution process."
  },
  {
    question: "Are there any hidden fees with SarePay?",
    answer: "No, SarePay is committed to transparency. All our fees are clearly outlined, and there are no hidden charges. For a detailed breakdown of our fees, please contact our sales team."
  },
  {
    question: "How can I contact SarePay for more information?",
    answer: "For more information, you can visit our Contact Us Page, contact our Support Team, or reach out via our social media channels. We are here to help you with any questions you may have."
  },
];

const GettingStarted: React.FC = () => {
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

export default GettingStarted;
