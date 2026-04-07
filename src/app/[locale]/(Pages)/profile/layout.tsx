import { auth } from "@/auth";
import NavTabs from "./_components/NavTabs";
import { User2 } from "lucide-react";
import Image from "next/image";

const ProfileLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth();
  return (
    <div className="section-margin">
      <div className="container">
        <div className="max-w-250 mx-auto">
          <div className="element-center flex-col gap-3 mb-10 bg-layer-gradient rounded-2xl p-6">
            <div className="element-center size-25 bg-muted rounded-lg overflow-hidden border-3 border-primary shadow-sm">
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
            </div>
            <div className="text-center">
              <h6>{session?.user.name}</h6>
              <span>{session?.user.email}</span>
            </div>
          </div>
          <NavTabs />
          <section className="mt-6 mx-auto p-5 md:p-10 bg-layer-gradient rounded-xl border shadow-sm">{children}</section>
        </div>
      </div>
    </div>
  );
};

export default ProfileLayout;
