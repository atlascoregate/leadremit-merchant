import Image from "next/image";

interface IconWrapperProps {
  src: string;
  alt: string;
  width: number | `${number}` | undefined;
  height: number | `${number}` | undefined;
}
const IconWrapper: React.FC<IconWrapperProps> = ({
  src,
  alt,
  width,
  height,
}) => {
  return (
    <Image
      src={src}
      className="cursor-pointer"
      alt={alt}
      width={width}
      height={height}
    />
  );
};

export default IconWrapper;
