import Image from "next/image";
import { useEffect, useState } from "react";

export default function OnboardingSidebar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const backgroundImageUrl: string = "/images/background.png";
  const styles: React.CSSProperties = {
    backgroundImage: `url(${backgroundImageUrl})`,
    backgroundSize: "cover",
    height: "100vh",
  };

  const texts = [
    "<p>Join our leading-edge payment infrastructure solution designed to simplify and secure your financial transactions.</p>",
    "<p>Begin your journey in just three straightforward steps: <br/> Sign up, integrate seamlessly, and securely process payments. <br/> Join us and enjoy a seamless payment experience.</p>",
    "<p>Don’t miss out! <br/> Join thousands of satisfied customers who trust Sarepay for their payment collection and disbursement needs. <br/> Sign up now!</p>"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000); 

    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <div className="w-1/2 p-4 lg:p-20 hidden md:block" style={styles}>
      <div className="pb-20">
        <Image
          src="/images/sarepay-logo.svg"
          alt="sarepay-logo"
          width={110}
          height={110}
          priority
        />
      </div>
      <div className="pb-20 flex justify-end">
        <Image
          src="/images/dot.svg"
          alt="dot-image"
          width={50}
          height={50}
          priority
        />
      </div>
      <div className="mb-2">
        <Image
          src="/images/quote.svg"
          alt="quote-image"
          width={20}
          height={20}
          priority
        />
      </div>
      <div className="carousel">
        <div
          className="carousel-text text-white mt-5 active"
          dangerouslySetInnerHTML={{ __html: texts[currentIndex] }}
        />
      </div>
      <div className="pb-20 flex justify-end mt-20">
        <Image
          src="/images/curve.svg"
          alt="curve-image"
          width={30}
          height={30}
          priority
        />
      </div>
    </div>
  );
}
