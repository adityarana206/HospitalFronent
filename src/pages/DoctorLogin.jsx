import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ArrowLeft, Stethoscope } from "lucide-react";
import axios from "axios";

const DoctorLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/api/v1/user/login`, {
        email,
        password,
      });
      if (data.success) {
        localStorage.setItem("doctorToken", data.token);
        navigate("/doctor/dashboard");
      } else {
        setError(data.message || "Invalid credentials.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Server connection failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f1fcfb] flex flex-col items-center justify-center p-6 relative">
      <button
        onClick={() => navigate("/")}
        className="absolute top-10 left-10 flex items-center gap-2 text-[#00a386] font-bold hover:gap-3 transition-all cursor-pointer"
      >
        <ArrowLeft size={18} /> Back to Home
      </button>

      <div className="bg-white w-full max-w-md rounded-[3.5rem] p-12 shadow-2xl shadow-teal-100/40 border border-slate-50 text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="space-y-4">
          <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto text-[#00a386] border-4 border-white shadow-inner">
            <Stethoscope size={40} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-[#137d6e] uppercase tracking-tight">Doctor Portal</h1>
            <p className="text-slate-400 font-bold text-xs italic">Sign in to manage your appointments</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative group">
            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-teal-300 group-focus-within:text-[#00a386] transition-colors" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full bg-[#f1fcfb] border border-teal-50 rounded-full py-4 pl-14 pr-6 text-sm font-bold outline-none focus:border-teal-200 focus:bg-white transition-all shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-teal-300 group-focus-within:text-[#00a386] transition-colors" size={18} />
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full bg-[#f1fcfb] border border-teal-50 rounded-full py-4 pl-14 pr-6 text-sm font-bold outline-none focus:border-teal-200 focus:bg-white transition-all shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-100 py-2 px-4 rounded-xl">
              <p className="text-rose-500 text-[10px] font-black uppercase tracking-widest">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#00a386] text-white py-5 rounded-full font-black text-sm uppercase tracking-widest shadow-xl shadow-teal-100/50 hover:bg-[#008f75] transition-all active:scale-95 cursor-pointer"
          >
            Login
          </button>
        </form>

        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-tighter">
          MediCare+ Doctor Portal
        </p>
      </div>
    </div>
  );
};

export default DoctorLogin;
