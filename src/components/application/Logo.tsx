import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";

type Props = {
  className?: string;
};
const Logo = ({ className }: Props) => {
  return (
    <Link href={Routes.ROOT} className="block w-fit">
      <Image
        src={"/logo.png"}
        alt="Logo"
        width={70}
        height={70}
        className={className}
        priority
      />
    </Link>
  );
};

export default Logo;
