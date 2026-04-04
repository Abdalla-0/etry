import { auth } from "@/auth";

const ProfilePage = async () => {
  const session = await auth();

  return (
    <div>
      <h1>Welcom {session?.user.name} to your profile</h1>
    </div>
  );
};

export default ProfilePage;
