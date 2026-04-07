import { auth } from "@/auth";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { CreditCard, RotateCcwKey, UserPen } from "lucide-react";
import UpdateProfileInfoForm from "./UpdateProfileInfoForm";
import ChangePasswordForm from "./ChangePasswordForm";

const ProfileSettingsPage = async () => {
  const session = await auth();

  const data = [
    {
      title: "Update Account Information",
      description: "Manage your personal details and profile information.",
      icon: UserPen,
      form: UpdateProfileInfoForm,
    },
    {
      title: "Change Password",
      description: "Enter your current password to set a new one.",
      icon: RotateCcwKey,
      form: ChangePasswordForm,
    },
    {
      title: "Payment Methods",
      description: "Enter your current password to set a new one.",
      icon: CreditCard,
      form: ChangePasswordForm,
    },
  ];
  return (
    <div className="space-y-6">
      {/* <SectionHeader
        title=""
        description="Manage your account preferences and security settings."
        titleClassName="text-5xl!"
        descriptionClassName="text-muted/60 text-sm"
        containerClassName="gap-2"
      /> */}
      <div className="grid gap-1">
        <h6>Account Settings</h6>
        <p className="text-muted">Manage your account preferences and security settings.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="grid gap-4 p-4 md:p-5 bg-card rounded-xl border shadow-sm"
          >
            <div className="grid gap-1">
              <h2 className="flex items-center gap-1 h6 font-normal!">
                {<item.icon size={20} />} {item.title}
              </h2>
              <p className="text-muted/60 text-sm">{item.description}</p>
            </div>
            {item.form && session?.user && <item.form user={session.user} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileSettingsPage;
