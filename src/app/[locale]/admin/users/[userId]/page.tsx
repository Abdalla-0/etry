
import { actionGetUserById } from "@/server/users/get";
import UserProfile from "../_components/UserProfile";

type Props = { params: Promise<{ userId: string, locale: string }> };
export default async function UserProfilePage({ params }: Props) {
  const { userId, locale } = await params;
  const result = await actionGetUserById(userId);

  if (!result.success || !result.user) {
    return <div>Not Found</div>;
  }

  const user = result.user;

  return <UserProfile user={user} locale={locale} />;
}
