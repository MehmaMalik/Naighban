import React, { useState } from 'react';
import { Shield, ArrowRight, CreditCard, Sparkles, Smartphone, Lock, CheckCircle2, Menu, ArrowLeft, X, KeyRound } from 'lucide-react';
import { loginUser } from '../services/store';

interface LoginVerificationScreenProps {
  onLoginSuccess: () => void;
}

export const LoginVerificationScreen: React.FC<LoginVerificationScreenProps> = ({ onLoginSuccess }) => {
  const [mobileNumber, setMobileNumber] = useState('300 8765432');
  const [cnicNumber, setCnicNumber] = useState('');
  const [showOtpStep, setShowOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState(['1', '2', '3', '4']);
  const [isCNICMode, setIsCNICMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleGetVerification = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOtpStep(true);
    setErrorMessage('');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otpCode.join('');
    // Any 4-digit code or "1234" unlocks the app
    if (enteredCode.length === 4) {
      loginUser(`+92 ${mobileNumber}`, cnicNumber || '35202-1234567-1');
      onLoginSuccess();
    } else {
      setErrorMessage('Please enter a 4-digit security code (Demo code: 1234)');
    }
  };

  const handleAutoLogin = () => {
    loginUser('+92 300 8765432', '35202-8888888-1');
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">
      {/* Outer Mobile Frame Mockup Container */}
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col min-h-[660px] relative">

        {/* Top Header Bar with Menu and Back Button */}
        <div className="bg-[#004D40] px-4 py-3 text-white flex items-center justify-between border-b border-teal-900 shadow-sm">
          <div className="flex items-center gap-2">
            {showOtpStep ? (
              <button
                onClick={() => setShowOtpStep(false)}
                className="p-1 rounded-full hover:bg-white/15 text-white transition-colors"
                title="Go Back"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
              </button>
            ) : (
              <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center">
                <Shield className="w-4 h-4 text-emerald-300 stroke-[2.2]" />
              </div>
            )}

            <h2 className="text-sm font-bold tracking-tight text-white">Login / Verification</h2>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 stroke-[2.2]" />}
          </button>
        </div>

        {/* Dropdown Quick Menu */}
        {isMenuOpen && (
          <div className="bg-slate-900 text-white p-4 space-y-2 text-xs border-b border-slate-700 animate-fadeIn z-20">
            <div className="font-bold text-teal-300 uppercase tracking-wider text-[10px]">Quick Demo Menu</div>
            <button
              onClick={handleAutoLogin}
              className="w-full text-left py-2 px-3 bg-teal-800 hover:bg-teal-700 rounded-xl font-bold flex items-center gap-2 text-white"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>⚡ Fast Auto Login (Demo)</span>
            </button>
            <button
              onClick={() => { setIsCNICMode(!isCNICMode); setIsMenuOpen(false); }}
              className="w-full text-left py-2 px-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold text-slate-200"
            >
              <span>Switch to {isCNICMode ? "Mobile Login" : "CNIC Login"}</span>
            </button>
          </div>
        )}

        {/* Main Card Content */}
        <div className="p-6 flex-1 flex flex-col justify-between bg-slate-50/50">

          {!showOtpStep ? (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center my-auto">

              {/* Deep Teal Shield Circle Icon */}
              <div className="w-16 h-16 rounded-full bg-[#004D40] flex items-center justify-center mb-5 shadow-md shadow-teal-900/20">
                <div className="relative">
                  <Shield className="w-8 h-8 text-white stroke-[2.2]" />
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 absolute -bottom-1 -right-1 fill-[#004D40]" />
                </div>
              </div>

              {/* Title & Subtitle */}
              <h1 className="text-2xl font-bold text-[#004D40] mb-2 tracking-tight">
                Welcome to Nigheban
              </h1>
              <p className="text-xs text-slate-500 max-w-[240px] leading-relaxed mb-4">
                {isCNICMode
                  ? "Enter your 13-digit CNIC to securely access your civic dashboard."
                  : "Enter your mobile number to securely access your civic dashboard."}
              </p>

              {/* Fast Auto Login Banner Button */}
              <button
                type="button"
                onClick={handleAutoLogin}
                className="w-full mb-4 py-2.5 px-4 bg-gradient-to-r from-emerald-600 via-teal-700 to-[#004D40] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all transform active:scale-[0.98] border border-emerald-400/30"
              >
                <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                <span>⚡ Fast Auto Login (Demo)</span>
              </button>

              <form onSubmit={handleGetVerification} className="w-full space-y-3.5">
                {!isCNICMode ? (
                  /* Mobile Input with Pakistan Flag +92 Prefix */
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50 focus-within:ring-2 focus-within:ring-[#004D40] focus-within:border-transparent transition-all">
                    <div className="flex items-center gap-1.5 px-3 py-3 bg-slate-100 border-r border-slate-200 text-slate-700 text-sm font-semibold select-none">
                      <span className="text-base" role="img" aria-label="Pakistan Flag">🇵🇰</span>
                      <span className="text-xs font-bold text-slate-800">+92</span>
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="3XX XXXXXXX"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full px-3 py-3 text-sm text-slate-800 bg-transparent placeholder-slate-400 focus:outline-none font-medium tracking-wide"
                    />
                  </div>
                ) : (
                  /* CNIC Input */
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50 focus-within:ring-2 focus-within:ring-[#004D40] focus-within:border-transparent transition-all">
                    <input
                      type="text"
                      required
                      placeholder="35202-XXXXXXX-X"
                      value={cnicNumber}
                      onChange={(e) => setCnicNumber(e.target.value)}
                      className="w-full px-3 py-3 text-sm text-slate-800 bg-transparent placeholder-slate-400 focus:outline-none font-medium tracking-wide"
                    />
                  </div>
                )}

                {/* Primary Button: Get Verification Code */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-4 bg-[#004D40] hover:bg-[#00392B] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md shadow-teal-900/15 transition-all transform active:scale-[0.98]"
                >
                  <span>Get Verification Code</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* OR Divider */}
              <div className="w-full my-4 flex items-center gap-3">
                <div className="flex-1 h-[1px] bg-slate-200"></div>
                <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">OR</span>
                <div className="flex-1 h-[1px] bg-slate-200"></div>
              </div>

              {/* Secondary Button: Login with CNIC / Mobile switch */}
              <button
                type="button"
                onClick={() => setIsCNICMode(!isCNICMode)}
                className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-[#004D40] text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
              >
                <CreditCard className="w-4 h-4 text-[#004D40]" />
                <span>{isCNICMode ? "Login with Mobile Number" : "Login with CNIC"}</span>
              </button>

            </div>
          ) : (
            /* Step 2: OTP Verification Screen */
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center my-auto">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#004D40] flex items-center justify-center mb-3 border border-emerald-100">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-[#004D40] mb-1">Verify Security Code</h2>
              <p className="text-xs text-slate-500 mb-3">
                Code sent to <span className="font-semibold text-slate-800">+92 {mobileNumber}</span>
              </p>

              {/* Dummy Code Banner Hint */}
              <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold px-3 py-1.5 rounded-xl mb-4 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                <span>Demo Code: <span className="underline font-extrabold text-[#004D40]">1234</span> (Any 4 digits unlock)</span>
              </div>

              {errorMessage && (
                <div className="text-xs font-bold text-red-600 mb-2">{errorMessage}</div>
              )}

              <form onSubmit={handleVerifyOtp} className="w-full space-y-4">
                <div className="flex justify-center gap-2">
                  {otpCode.map((digit, idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => {
                        const newOtp = [...otpCode];
                        newOtp[idx] = e.target.value;
                        setOtpCode(newOtp);
                      }}
                      className="w-12 h-12 text-center text-lg font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:outline-none bg-slate-50 text-[#004D40]"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#004D40] hover:bg-[#00392B] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Confirm & Access Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowOtpStep(false)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-700 underline block mx-auto"
                >
                  Change Mobile Number
                </button>
              </form>
            </div>
          )}

          {/* Footer Security Protocol Banner */}
          <div className="mt-4 bg-[#E0F2FE]/80 border border-sky-200/80 rounded-full px-4 py-2.5 flex items-center justify-center gap-2 text-center">
            <Shield className="w-3.5 h-3.5 text-[#0369A1] flex-shrink-0" />
            <p className="text-[11px] font-medium text-[#0369A1] tracking-tight">
              Your data is secured by the Civic Guardian protocol.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
