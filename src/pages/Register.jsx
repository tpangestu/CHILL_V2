import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuth, useForm } from "../hooks";

const Register = () => {
  const navigate = useNavigate();
  const { register, loading, error, setError } = useAuth();

  // Gunakan useForm untuk handle form state
  const { values, handleChange, handleSubmit } = useForm(
    {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    async (formData) => {
      // Validasi
      if (!formData.username || !formData.email || !formData.password) {
        setError("Semua field harus diisi");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Password dan konfirmasi password tidak sama");
        return;
      }

      if (formData.password.length < 6) {
        setError("Password minimal 6 karakter");
        return;
      }

      // Kirim data ke API (tanpa confirmPassword)
      const userData = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      };

      const result = await register(userData);

      if (result.success) {
        alert("Registrasi berhasil! Silakan login.");
        navigate("/");
      }
    }
  );

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center p-4">
      {/* Background image layer */}
      <div className="fixed inset-0 z-0">
        {/* Gambar background untuk halaman registrasi */}
        <img
          src="/assets/bg-daftar.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-gray-900/85 backdrop-blur-sm rounded-lg p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4 gap-2">
            <img src="/logo-white.svg" alt="Chill logo" className="h-5 md:h-8 lg:h-10" />
            <h1 className="text-white text-3xl font-bold mb-2">CHILL</h1>

            </div>
            <p className="text-gray-100">Daftar</p>
            <p className="text-gray-500 text-sm">Selamat Datang!</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <Input
              label="Username"
              name="username"
              placeholder="Masukkan username"
              value={values.username}
              onChange={handleChange}
              required
            />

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

            <Input
              label="Konfirmasi Kata Sandi"
              name="confirmPassword"
              type="password"
              placeholder="Masukkan kata sandi"
              value={values.confirmPassword}
              onChange={handleChange}
              required
            />

            <div className="text-xs text-gray-400">
              Sudah punya akun?{" "}
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-blue-500 hover:underline cursor-pointer"
              >
                Masuk
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full cursor-pointer"
              disabled={loading}
            >
              {loading ? "Mendaftar..." : "Daftar"}
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-900 text-gray-400">
                  Atau daftar dengan Google
                </span>
              </div>
            </div>

            <button
              type="button"
              className="w-full cursor-pointer px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <span>Google</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
