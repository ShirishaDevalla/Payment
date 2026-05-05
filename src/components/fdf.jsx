import { useState } from "react";

// (Keep your SVG components as-is)

const PaymentPage = () => {
  const [isDark, setIsDark] = useState(false);
  const dark = isDark;

  const CircleBlueIcon = () => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="15" r="15" fill="#1D6AE5" opacity="0.15" />
      <circle cx="15" cy="15" r="8" fill="white" />
      <circle cx="15" cy="15" r="5" fill="#1D6AE5" />
    </svg>
  );

  const GreenCheckIcon = ({ size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="15" r="15" fill="#22C55E" />
      <path
        d="M9 15.5L13 19.5L21 11"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const ProductIcon = ({ size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="15" r="15" fill="#1D6AE5" />
      <rect x="8" y="10" width="14" height="10" rx="2" fill="white" opacity="0.3" />
      <rect x="8" y="10" width="14" height="10" rx="2" stroke="white" strokeWidth="1.5" />
      <path d="M11 14h8M11 17h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );

  const PaymentIcon = ({ size = 30, dim = false }) => (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="15" r="15" fill={dim ? "#9CA3AF" : "#E5E7EB"} />
      <circle
        cx="15"
        cy="15"
        r="8"
        stroke={dim ? "#6B7280" : "#9CA3AF"}
        strokeWidth="1.5"
        fill="none"
      />
      <text
        x="15"
        y="19"
        textAnchor="middle"
        fontSize="10"
        fill={dim ? "#6B7280" : "#9CA3AF"}
      >
        ₹
      </text>
    </svg>
  );

  const ContactIcon = () => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <circle cx="15" cy="15" r="15" fill="#E5E7EB" />
      <circle cx="15" cy="13" r="3" stroke="#6B7280" strokeWidth="1.5" fill="none" />
      <path
        d="M8 24c0-3.866 3.134-7 7-7s7 3.134 7 7"
        stroke="#6B7280"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-5 font-sans ${dark ? "bg-[#1a2236]" : "bg-[#e8ecf5]"
        }`}
    >
      {/* Main Container */}
      <div className="relative w-[860px] min-h-[680px] flex flex-col">

        {/* Toggle */}
        <div className="flex justify-end mb-4 gap-2.5">
          <button
            onClick={() => setIsDark(false)}
            className={`px-4 py-1 rounded-full text-sm font-semibold text-white ${!dark ? "bg-blue-600" : "bg-gray-600"
              }`}
          >
            Light
          </button>

          <button
            onClick={() => setIsDark(true)}
            className={`px-4 py-1 rounded-full text-sm font-semibold text-white ${dark ? "bg-blue-600" : "bg-gray-800"
              }`}
          >
            Dark
          </button>
        </div>

        {/* Layout */}
        <div className="flex gap-4 items-start">

          {/* LEFT SIDEBAR */}
          <div
            className={`w-[280px] min-h-[560px] rounded-xl p-5 relative shadow-lg ${dark
              ? "bg-gray-700"
              : "bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400"
              }`}
          >
            {/* Logo */}
            <div className="mb-8">
              <CircleBlueIcon />
            </div>

            {/* Steps */}
            <div className="flex flex-col space-y-4">

              {/* Step 1 */}
              <div className="flex items-center gap-4">
                <GreenCheckIcon />
                <div>
                  <p className="text-[10px] text-gray-400">STEP 1</p>
                  <p className="text-sm font-bold text-black dark:text-white">
                    Basic Details
                  </p>
                </div>
              </div>

              <div className="ml-3 w-[2px] h-9 bg-green-500"></div>

              {/* Step 2 */}
              <div className="flex items-center gap-4">
                <GreenCheckIcon />
                <div>
                  <p className="text-[10px] text-gray-400">STEP 2</p>
                  <p className="text-sm font-bold text-black dark:text-white">
                    Company Details
                  </p>
                </div>
              </div>

              <div className="ml-3 w-[2px] h-9 bg-green-500"></div>

              {/* Step 3 */}
              <div className="flex items-center gap-4">
                <ProductIcon />
                <div>
                  <p className="text-[10px] text-gray-400">STEP 3</p>
                  <p className="text-sm font-bold text-black dark:text-white">
                    Product Details
                  </p>
                </div>
              </div>

              <div className="ml-3 w-[2px] h-9 border-l-2 border-dashed border-gray-400"></div>

              {/* Step 4 */}
              <div className="flex items-center gap-4">
                <PaymentIcon dim={dark} />
                <div>
                  <p className="text-[10px] text-gray-400">STEP 4</p>
                  <p className="text-sm font-bold text-gray-400">
                    Payment Details
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="absolute bottom-6 left-5 right-5 bg-white dark:bg-gray-600 rounded-lg p-3 flex items-center gap-3 shadow">
              <ContactIcon />
              <div>
                <p className="text-xs text-gray-400">Having troubles?</p>
                <p className="text-sm font-bold text-black dark:text-white">
                  Contact Us
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex-1 flex flex-col gap-4">

            {/* Step Tracker */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-5 shadow">

              {/* Icons Row */}
              <div className="flex items-center mb-2">
                <GreenCheckSmall />
                <div className="flex-1 h-[2px] bg-green-500"></div>

                <GreenCheckSmall />
                <div className="flex-1 h-[2px] bg-green-500"></div>

                <OTPIcon />
                <div className="flex-1 h-[2px] border-t-2 border-dashed border-gray-400"></div>

                <CreateCodeIcon />
              </div>

              {/* Labels */}
              <div className="flex justify-between text-xs">
                {["Card Details", "Form Review", "OTP", "Create Code"].map((t, i) => (
                  <div key={i}>
                    <p className="text-gray-400">Step {i + 1}</p>
                    <p className="font-bold text-black dark:text-white">{t}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex gap-4">

              {/* Left Cards */}
              <div className="w-[220px] flex flex-col gap-4">

                {/* Card Details */}
                <div className="bg-white dark:bg-gray-700 rounded-xl p-4 shadow">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <GreenCheckSmall />
                      <span className="text-sm font-semibold">Card Details</span>
                    </div>
                    <span className="text-[10px] text-green-500 border px-2 rounded">
                      Completed
                    </span>
                  </div>

                  <div className="ml-3 h-6 border-l border-gray-300"></div>

                  <div className="flex justify-between items-start mt-2">
                    <div className="flex gap-2">
                      <ProductIcon size={24} />
                      <div>
                        <p className="text-sm font-semibold">
                          Product Details
                        </p>
                        <p className="text-[10px] text-gray-400">
                          Step-by-step review process
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] text-blue-500 border px-2 rounded">
                      In Progress
                    </span>
                  </div>
                </div>

                {/* Application */}
                <div className="bg-white dark:bg-gray-700 rounded-xl p-4 shadow">
                  <ApplicationIcon />
                  <p className="text-xs text-gray-400 mt-2">STEP 2</p>
                  <p className="text-lg font-bold">Application Review</p>
                  <p className="text-xs text-gray-400 mb-3">
                    Review process
                  </p>

                  <div className="bg-blue-600 p-3 rounded text-white">
                    <p className="text-[10px]">TIME REMAINING</p>
                    <p className="text-lg font-bold">48 Hours</p>
                    <div className="bg-white/30 h-1 rounded mt-2">
                      <div className="bg-white h-1 w-[35%] rounded"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Form */}
              <div className="flex-1 bg-white dark:bg-gray-700 rounded-xl p-5 shadow">

                <div className="flex items-center gap-3 mb-2">
                  <PaymentIconActive />
                  <div>
                    <p className="text-xs text-gray-400">STEP 4/4</p>
                    <p className="text-lg font-bold">Payment Details</p>
                  </div>
                </div>

                <div className="h-[2px] bg-blue-600 mb-4"></div>

                <input className="w-full p-2 mb-2 rounded bg-gray-100 dark:bg-gray-600" placeholder="Name" />
                <input className="w-full p-2 mb-2 rounded bg-gray-100 dark:bg-gray-600" placeholder="Card Number" />

                <div className="flex gap-2 mb-4">
                  <input className="flex-1 p-2 rounded bg-gray-100 dark:bg-gray-600" placeholder="Expiry" />
                  <input className="flex-1 p-2 rounded bg-gray-100 dark:bg-gray-600" placeholder="CVV" />
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 border rounded p-2">
                    Previous
                  </button>
                  <button className="flex-1 bg-blue-600 text-white rounded p-2">
                    Next
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;