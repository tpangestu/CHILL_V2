import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuth, useForm } from "../hooks";

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, error, setError } = useAuth();

  // Gunakan useForm untuk handle form state
  const { values, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    async (formData) => {
      // Validasi
      if (!formData.email || !formData.password) {
        setError("Email dan password harus diisi");
        return;
      }

      // Call login dari useAuth hook
      const result = await login(formData.email, formData.password);

      if (result.success) {
        navigate("/home");
      }
    }
  );

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center p-4">
      {/* Background image layer */}
      <div className="fixed inset-0 z-0">
        {/* Gambar background kursi teater */}
        <img
          src="/assets/bg-login.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 w-full max-w-md ">
        <div className="bg-gray-900/85 backdrop-blur-sm rounded-lg p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4 gap-2">
              <img
                src="/logo-white.svg"
                alt="Chill logo"
                className="h-5 md:h-8 lg:h-10"
              />
              <h1 className="text-white text-3xl font-bold mb-2">CHILL</h1>
            </div>
            <p className="text-gray-100">Masuk</p>
            <p className="text-gray-500 text-sm">Selamat Datang Kembali!</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Masukkan email"
              value={values.email}
              onChange={handleChange}
              required
            />

            <Input
              label="Kata Sandi"
              name="password"
              type="password"
              placeholder="Masukkan kata sandi"
              value={values.password}
              onChange={handleChange}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-400">
                <input type="checkbox" className="mr-2" />
                Ingat saya
              </label>
              <a href="#" className="text-blue-500 hover:underline">
                Lupa kata sandi?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full cursor-pointer"
              disabled={loading}
            >
              {loading ? "Memproses..." : "Masuk"}
            </Button>

            <div className="text-center text-gray-400 text-sm">
              Belum punya akun?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="text-blue-500 hover:underline cursor-pointer"
              >
                Daftar
              </button>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-900 text-gray-400">Atau</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                className="w-full cursor-pointer px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <span>Google</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
