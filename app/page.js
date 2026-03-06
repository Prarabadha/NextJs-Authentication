import AuthForm from "@/components/auth-form";

export default async function Home({ searchParams }) {
  const formMode = searchParams.mode || "login";
  console.log(searchParams);
  return <AuthForm mode={formMode} />;
}
