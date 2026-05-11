import Logo from "@/components/application/Logo";
import { Actions, HeaderMobile, Navbar } from ".";

type Props = {
  logoUrl?: string;
  contactPhone?: string;
};
const Header = ({ logoUrl, contactPhone }: Props) => {
  return (
    <header className="sticky top-0 left-0 w-full bg-card py-1 md:py-3 shadow-md z-20">
      <div className="container">
        <div className="flex items-center justify-between gap-4">
          {/* logo  */}
          <Logo url={logoUrl} />
          {/* Navbar  */}
          <Navbar />
          {/* Actions  */}
          <Actions contactPhone={contactPhone} />
          <HeaderMobile />
        </div>
      </div>
    </header>
  );
};

export default Header;
