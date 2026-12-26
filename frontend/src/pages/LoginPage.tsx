import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Phone, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { loginWithPassword, register, sendOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'password' | 'otp' | 'register'>('password');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [debugOtp, setDebugOtp] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'password') {
        await loginWithPassword(identifier, password);
        navigate('/my-account');
      } else if (mode === 'register') {
        await register({ name, email: identifier.includes('@') ? identifier : undefined, phone: !identifier.includes('@') ? identifier : undefined, password });
        navigate('/my-account');
      } else if (mode === 'otp') {
        if (!otpSent) {
          const res = await sendOtp(phone);
          setOtpSent(true);
          if (res.debug_otp) setDebugOtp(res.debug_otp);
        } else {
          await verifyOtp(phone, otp, name);
          navigate('/my-account');
        }
      }
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Authentication failed. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white p-8 rounded-3xl border border-amber-100 shadow-sm">
        <h1 className="text-2xl font-black text-orange-950 mb-2 flex items-center gap-2">
          <LogIn size={22} /> {mode === 'register' ? 'Create Account' : 'Sign In'}
        </h1>
        <p className="text-xs text-stone-500 mb-6">Access your orders, saved addresses &amp; faster checkout.</p>

        <div className="grid grid-cols-3 gap-1.5 mb-6 bg-amber-50 p-1 rounded-xl text-xs font-bold">
          <button type="button" onClick={() => setMode('password')} className={`py-2 rounded-lg cursor-pointer ${mode === 'password' ? 'bg-white shadow-xs text-orange-950' : 'text-stone-600'}`}>Password</button>
          <button type="button" onClick={() => setMode('otp')} className={`py-2 rounded-lg cursor-pointer ${mode === 'otp' ? 'bg-white shadow-xs text-orange-950' : 'text-stone-600'}`}>Mobile OTP</button>
          <button type="button" onClick={() => setMode('register')} className={`py-2 rounded-lg cursor-pointer ${mode === 'register' ? 'bg-white shadow-xs text-orange-950' : 'text-stone-600'}`}>Register</button>
        </div>

        {error && <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-sm" />
          )}

          {mode !== 'otp' ? (
            <>
              <input required value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="Email or Phone" className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-sm" />
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-amber-200 text-sm" />
              </div>
            </>
          ) : (
            <>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile Number" className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-amber-200 text-sm" />
              </div>
              {otpSent && (
                <>
                  <input required value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit OTP" className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 text-sm" />
                  {debugOtp && <p className="text-[11px] text-amber-700">Dev OTP: {debugOtp}</p>}
                </>
              )}
            </>
          )}

          <button type="submit" className="w-full py-3 rounded-xl bg-orange-900 hover:bg-orange-950 text-white font-bold text-sm cursor-pointer">
            {mode === 'otp' ? (otpSent ? 'Verify & Sign In' : 'Send OTP') : mode === 'register' ? 'Create Account' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};
