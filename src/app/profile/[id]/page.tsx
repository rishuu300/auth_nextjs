import { Suspense } from "react";

export default function UserProfile({ params }: {
  params: Promise<{ id: string }>
}) {
  return (
    <Suspense fallback={<div>Loading profile...</div>}>
      <ProfileDetails params={params} />
    </Suspense>
  );
}

async function ProfileDetails({ params }: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold">User Profile</h1>
      <p>Profile ID: {id}</p>
    </div>
  );
}