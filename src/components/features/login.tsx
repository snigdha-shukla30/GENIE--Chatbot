export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#181e2a] via-[#232b45] to-[#2d365a] px-4">
      <div className="w-full max-w-md bg-gradient-to-br from-[#f5f7fa] via-[#e5eaf4] to-[#dbe6fd] border border-[#b7c2e9] rounded-2xl shadow-xl p-8 relative backdrop-blur-sm">
        {/* Avatar */}
        <div className="flex justify-center -mt-14 mb-4">
          <div className="bg-gradient-to-tr from-[#b4c6fc] via-[#e0e7ff] to-[#6b7bd1] rounded-full p-4 shadow-md">
            <svg
              className="w-10 h-10 text-[#232b45]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 11c1.66 0 3-1.34 3-3S13.66 5 12 5s-3 1.34-3 3 1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z"
              />
            </svg>
          </div>
        </div>

        {/* Branding */}
        <div className="flex flex-col items-center mb-6">
          <span className="text-3xl font-extrabold text-[#232b45] mb-1 drop-shadow tracking-wider">
            Genie
          </span>
          <span className="text-[#232b45] font-medium">Sign in to your account</span>
        </div>

        {/* Login Form */}
        <form className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-bold text-[#232b45] mb-1"
            >
              Email
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5c6ac4]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 4H8a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2z"
                  />
                </svg>
              </span>
              <input
                type="email"
                id="email"
                autoComplete="email"
                required
                className="w-full pl-10 pr-4 py-2 bg-white border border-[#b7c2e9] rounded-md text-[#232b45] placeholder-[#6b7bd1] font-semibold focus:outline-none focus:ring-2 focus:ring-[#5c6ac4] focus:border-[#5c6ac4] transition"
                placeholder="you@example.com"
                aria-label="Email"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-bold text-[#232b45] mb-1"
            >
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5c6ac4]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 11c1.66 0 3-1.34 3-3S13.66 5 12 5s-3 1.34-3 3 1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z"
                  />
                </svg>
              </span>
              <input
                type="password"
                id="password"
                autoComplete="current-password"
                required
                className="w-full pl-10 pr-4 py-2 bg-white border border-[#b7c2e9] rounded-md text-[#232b45] placeholder-[#6b7bd1] font-semibold focus:outline-none focus:ring-2 focus:ring-[#5c6ac4] focus:border-[#5c6ac4] transition"
                placeholder="••••••••"
                aria-label="Password"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <a
              href="#"
              className="text-sm text-[#5c6ac4] font-bold hover:underline focus:outline-none"
            >
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-[#6b7bd1] via-[#a5b4fc] to-[#e0e7ff] text-[#232b45] font-extrabold rounded-md shadow-md hover:from-[#a5b4fc] hover:to-[#6b7bd1] focus:outline-none focus:ring-2 focus:ring-[#5c6ac4] focus:ring-offset-1 transition-colors"
          >
            Login
          </button>
        </form>

        {/* Signup Link */}
        <div className="mt-6 text-center text-sm text-[#5c6ac4] font-bold">
          Don&apos;t have an account?{' '}
          <a
            href="#"
            className="text-[#232b45] font-extrabold hover:underline"
          >
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
}
