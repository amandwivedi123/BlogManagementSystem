import RegisterForm from "@/components/register";

export default function RegisterPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left side: branding (swapped for variety or consistency) */}
       <div className="hidden lg:flex flex-col items-center justify-center bg-primary p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-extrabold mb-6">Join the Community.</h1>
          <p className="text-xl text-primary-content opacity-90 max-w-md mx-auto">
            Create an account to start writing, following, and interacting with the best ideas.
          </p>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
             <h1 className="text-2xl font-bold text-primary">BlogApp</h1>
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
