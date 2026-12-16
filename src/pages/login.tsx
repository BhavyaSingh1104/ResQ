import { useState } from "react";
import {
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const login = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login Successful 🎉");

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-6">

      <form
        onSubmit={login}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md"
      >

        <h1 className="text-4xl font-bold text-center mb-3 text-slate-900">
          Welcome Back
        </h1>

        <p className="text-center text-slate-500 mb-8">
          Login to your CrisisAI account
        </p>

        {/* Email */}

        <label className="font-semibold text-slate-700">
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          className="mt-2 mb-6 w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-500"
        />

        {/* Password */}

        <label className="font-semibold text-slate-700">
          Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          className="mt-2 w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-500"
        />

        {/* Login button */}

        <button
          type="submit"
          className="mt-8 w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700"
        >
          Login
        </button>

        {/* Signup */}

        <p className="mt-6 text-center text-slate-500">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Login;