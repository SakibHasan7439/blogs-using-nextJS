import LoginForm from "../_components/login-form";

export default function LoginPage() {
  return (
    <>
      <div className="flex min-h-screen items-center justify-center">
        <div className="w-full max-w-md space-y-6 rounded-lg border p-8 shadow-lg">
          <div className="space-y-6 text-center">
            <h1 className="text-3xl font-bold">Welcome Back!</h1>
            <p className="text-gray-500">
              Enter your credentials to login your account
            </p>
          </div>

          <LoginForm />
        </div>
      </div>
    </>
  )
}
