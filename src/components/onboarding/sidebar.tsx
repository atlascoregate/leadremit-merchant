import Image from "next/image";

export default function OnboardingSidebar() {
  const backgroundImageUrl: string = "/images/background.png";
  const styles: React.CSSProperties = {
    backgroundImage: `url(${backgroundImageUrl})`,
    backgroundSize: "cover",
    height: "100vh",
  };
  return (
    <div className="w-1/2 p-4 lg:p-20 hidden md:block" style={styles}>
      <div className="pb-20">
        <Image
          src="/images/sarepay-logo.svg"
          alt="Sarepay Logo"
          width={150}
          height={150}
          priority
        />
      </div>
      <div className="pt-20">"</div>
      <p className="text-white p-font">
        The passage experienced a surge in popularity
        <br /> during the 1960s when Letraset used it on their <br />
        dry-transfer sheets, and again during the 90s as <br />
        desktop publishers bundled the text with their
        <br /> software.
      </p>
      <div className="mt-10 flex">
        <p className="text-white mr-2">Vincent Obi</p>
        <Image
          src="/images/circle-check-full.svg"
          alt="Sarepay Logo"
          width={12}
          height={24}
          priority
        />
      </div>
    </div>
  );
}
