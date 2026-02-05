import React, { useState } from 'react';
import { Camera } from 'lucide-react';


const CustomInput = ({ label, type = "text", placeholder, defaultValue, required }) => (
  <div className="relative mb-6">
    <label className="absolute -top-2.5 left-3 bg-gray-50 px-1 text-xs font-semibold text-purple-600 z-10">
      {label}{required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      defaultValue={defaultValue}
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-transparent text-sm focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-colors"
    />
  </div>
);

// --- Radio Button Component ---
const RadioOption = ({ label, name, value, defaultChecked }) => (
  <label className="flex items-center space-x-2 cursor-pointer mr-6">
    <div className="relative flex items-center">
      <input 
        type="radio" 
        name={name} 
        value={value} 
        defaultChecked={defaultChecked}
        className="peer h-5 w-5 appearance-none rounded-full border border-gray-300 checked:border-purple-600 checked:bg-purple-600 transition-all"
      />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
    </div>
    <span className="text-sm text-gray-700">{label}</span>
  </label>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome'); // 'welcome', 'login', 'register', 'profile'

  // --- Screen 1: Welcome ---
  const WelcomeScreen = () => (
    <div className="flex flex-col h-full bg-gray-50 relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-1/2 pointer-events-none">
         {/* Using span for bubbles for simplicity */}
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm left-[30%] top-[25%]">6</span>
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm left-[45%] top-[28%]">7</span>
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm left-[50%] top-[38%]">1</span>
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm left-[55%] top-[48%]">2</span>
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm left-[68%] top-[55%]">3</span>
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm left-[82%] top-[62%]">4</span>
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm left-[92%] top-[68%]">5</span>
         <span className="absolute w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold shadow-sm right-4 top-[15%]">8</span>
      </div>

      <div className="mt-auto px-6 pb-10 z-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <button 
          onClick={() => setCurrentScreen('register')}
          className="w-full py-3 bg-[#6C25FF] text-white rounded-lg font-medium mb-3 hover:bg-[#5a1ee0] transition-colors"
        >
          Create Account
        </button>
        <button 
          onClick={() => setCurrentScreen('login')}
          className="w-full py-3 bg-[#CEBAFF] text-gray-900 rounded-lg font-medium hover:bg-[#bfabf0] transition-colors"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );

  // --- Screen 2: Login ---
  const LoginScreen = () => (
    <div className="flex flex-col h-full bg-gray-50 px-6 pt-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-2 w-2/3">Signin to your PopX account</h1>
      <p className="text-gray-500 mb-8 text-sm leading-relaxed w-3/4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <div className="mt-4">
        <CustomInput label="Email Address" placeholder="Enter email address" />
        <CustomInput label="Password" type="password" placeholder="Enter password" />
        
        <button 
          onClick={() => setCurrentScreen('profile')}
          className="w-full py-3 bg-gray-300 text-white font-medium rounded-lg mt-2 hover:bg-[#6C25FF] transition-colors"
        >
          Login
        </button>
      </div>
    </div>
  );

  // --- Screen 3: Create Account ---
  const RegisterScreen = () => (
    <div className="flex flex-col h-full bg-gray-50 px-6 pt-10 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-8 w-3/4 leading-tight">
        Create your <br/> PopX account
      </h1>

      <div className="flex flex-col">
        <CustomInput label="Full Name" defaultValue="Marry Doe" required />
        <CustomInput label="Phone number" defaultValue="Marry Doe" required />
        <CustomInput label="Email address" defaultValue="Marry Doe" required />
        <CustomInput label="Password" type="password" defaultValue="Marry Doe" required />
        <CustomInput label="Company name" defaultValue="Marry Doe" />

        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-900 mb-3">Are you an Agency?<span className="text-red-500">*</span></p>
          <div className="flex">
            <RadioOption label="Yes" name="agency" value="yes" defaultChecked />
            <RadioOption label="No" name="agency" value="no" />
          </div>
        </div>

        <button 
          onClick={() => setCurrentScreen('profile')}
          className="w-full py-3 bg-[#6C25FF] text-white font-medium rounded-lg mb-8 hover:bg-[#5a1ee0] transition-colors"
        >
          Create Account
        </button>
      </div>
    </div>
  );

  // --- Screen 4: Account Settings (Profile) ---
  const ProfileScreen = () => (
    <div className="flex flex-col h-full bg-gray-50 overflow-hidden">
      <div className="bg-white px-6 py-5 border-b border-gray-200 shadow-sm">
        <h2 className="text-lg font-medium text-gray-900">Account Settings</h2>
      </div>

      <div className="px-6 py-6 flex-1">
        <div className="flex items-start gap-5 mb-6">
          <div className="relative">
            {/* Avatar Placeholder */}
            <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 border-2 border-white shadow-sm">
                <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                />
            </div>
            {/* Camera Icon Overlay */}
            <div className="absolute bottom-0 right-0 bg-[#6C25FF] p-1.5 rounded-full border-2 border-white cursor-pointer hover:bg-[#5a1ee0] transition-colors">
              <Camera className="w-3 h-3 text-white" />
            </div>
          </div>
          
          <div className="pt-2">
            <h3 className="font-bold text-gray-900 text-lg">Marry Doe</h3>
            <p className="text-gray-600 text-sm">Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-6 border-b border-dashed border-gray-300 pb-6">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <p className="text-gray-600 text-sm leading-relaxed border-b border-dashed border-gray-300 pb-6">
           {/* Additional placeholder content to match dashed lines in screenshot */}
        </p>
      </div>
      
      {/* Footer navigation would go here */}
      <div className="mt-auto p-4 flex justify-center pb-8">
          <button 
             onClick={() => setCurrentScreen('welcome')}
             className="text-gray-400 text-sm hover:text-purple-600 transition-colors"
          >
             Log Out (Demo)
          </button>
      </div>
    </div>
  );

  // --- Main Render Logic ---
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-sans">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-93.75 h-166.75 bg-gray-50 shadow-2xl rounded-xl overflow-hidden relative border border-gray-300">
        
        {currentScreen === 'welcome' && <WelcomeScreen />}
        {currentScreen === 'login' && <LoginScreen />}
        {currentScreen === 'register' && <RegisterScreen />}
        {currentScreen === 'profile' && <ProfileScreen />}

      </div>
    </div>
  );
}