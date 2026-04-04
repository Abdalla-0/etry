import { auth } from "@/auth";
import NavTabs from "./_components/NavTabs";
import { User2 } from "lucide-react";
import Image from "next/image";


const ProfileLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth();
  return (
    <div className="section-margin">
      <div className="container">
        <div className="element-center gap-3 mb-10">
          <span className="element-center size-25 bg-muted rounded-full overflow-hidden border-3 border-primary shadow-sm">
            {session?.user.image ? (
              <Image
                src={session.user.image}
                width={100}
                height={100}
                alt="Profile Image"
                className="object-cover size-25"
              />
            ) : (
              <User2 size={40} />
            )}
          </span>
          <div>
            <h6>{session?.user.name}</h6>
            <span>{session?.user.email}</span>
          </div>
        </div>
        <NavTabs />
        <div className="mt-10 max-w-250 mx-auto">{children}</div>
      </div>
    </div>
  );
};

export default ProfileLayout;
