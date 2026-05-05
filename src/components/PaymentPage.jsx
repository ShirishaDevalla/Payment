import { useState, useEffect } from "react";
import BasicDetails from '../assets/images/BasicDetails.png'
import CompanyLine from '../assets/images/CompanyLine.png'
import ProductDetails from '../assets/images/ProductDetails.png'
import PaymentDetails from '../assets/images/PaymentDetails.png'
import Contact from '../assets/images/Contact.png'
import AmountLine from '../assets/images/AmountLine.png'
import Line from '../assets/images/Line.png'
import Aotp from '../assets/images/Aotp.png'
import CreateCode from '../assets/images/CreateCode.png'
import AotpLine from '../assets/images/AotpLine.png'
import Application from '../assets/images/Application.png'
import LeftArrow from '../assets/images/LeftArrow.png'
import RightArrow from '../assets/images/RightArrow.png'
import Card from '../assets/images/Card.png'
import Amount from '../assets/images/Amount.png'

const PaymentPage = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="h-screen flex items-center justify-center  text-black dark:text-white">


      <div className="relative h-[632px] w-[808px] bg-sky-200 dark:bg-gray-200 rounded-lg shadow-md">


        <div className="absolute top-2 right-4 space-x-3">
          <button onClick={() => setIsDark(true)} className="px-4 py-1 bg-black text-white rounded-2xl">
            Dark
          </button>

          <button onClick={() => setIsDark(false)} className="px-4 py-1 bg-gray-300 text-black rounded-2xl" >
            Light
          </button>
        </div>


        <div className="absolute w-[273px] h-[530px] top-[51px] left-[37px] rounded-[12px] bg-gray-300 dark:bg-gray-700 ">

          <div className="relative w-full h-full bg-gradient-to-tr from-blue-100 to-blue-400 dark:bg-none dark:bg-gray-700 rounded-xl">

            <div className="flex">
              <img className="absolute w-[30px] h-[30px] top-[101px] left-[28px] rounded-full" src={BasicDetails} alt="" />
              <div className="flex flex-col absolute top-[98px] left-[74px] text-sm">
                <p>Step1</p>
                <p className="font-bold">Basic Details</p>
              </div>
            </div>

            <div className="absolute top-[136px] left-[39px]">
              <img src={CompanyLine} alt="" />
            </div>


            <div className="flex">
              <img className="absolute w-[30px] h-[30px] top-[164px] left-[28px] rounded-full"
                src={BasicDetails} alt="" />
              <div className="flex flex-col absolute top-[162px] left-[74px] text-sm">
                <p>Step2</p>
                <p className="font-bold">Company Details</p>
              </div>
            </div>


            <div className="absolute top-[196px] left-[39px]">
              <img src={CompanyLine} alt="" />
            </div>


            <div className="flex">
              <img className="absolute w-[30px] h-[30px] top-[224px] left-[28px] rounded-full" src={ProductDetails} alt="" />
              <div className="flex flex-col absolute top-[216px] left-[74px] text-sm">
                <p>Step3</p>
                <p className="font-bold">Product Details</p>
              </div>
            </div>


            <div className="absolute top-[256px] left-[39px]">
              <img src={AmountLine} alt="" />
            </div>


            <div className="flex">
              <img
                className="absolute w-[30px] h-[30px] top-[286px] left-[28px] rounded-full bg-black"
                src={PaymentDetails}
                alt=""
              />
              <div className="flex flex-col absolute top-[278px] left-[70px] text-sm">
                <p>Step4</p>
                <p className="font-bold">Payment Details</p>
              </div>
            </div>


            <div className="flex absolute bottom-[30px] left-[30px] bg-white dark:bg-none dark:bg-gray-700 rounded-md p-3">
              <img className="w-[30px] h-[30px] bg-black rounded-full" src={Contact} alt="" />
              <div className="flex flex-col ml-4 text-sm">
                <p>Having troubles?</p>
                <p className="font-bold">Contact Us</p>
              </div>
            </div>

          </div>
        </div>

        <div className="absolute w-[430px] h-[116px] top-[52px] left-[342px] rounded-[12px] bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
          <div className="relative w-full h-full bg-white dark:bg-none dark:bg-gray-700 rounded-xl">
            <div className="relative flex">

              <img className="absolute w-[24px] h-[24px] top-[23px] left-[22px] rounded-full"
                src={BasicDetails} alt="" />

              <img className="absolute w-[67px] top-[36px] left-[54px]"
                src={Line} alt="" />

              <img className="absolute w-[24px] h-[24px] top-[23px] left-[129px] rounded-full"
                src={BasicDetails} alt="" />

              <img className="absolute w-[67px] top-[36px] left-[161px]"
                src={Line} alt="" />

              <img className="absolute w-[24px] h-[24px] top-[23px] left-[236px] rounded-full"
                src={Aotp} alt="" />

              <img className="absolute w-[67px] top-[36px] left-[268px]"
                src={AotpLine} alt="" />

              <img className="absolute w-[18px] h-[18px] top-[26px] left-[348px] rounded-full"
                src={CreateCode} alt="" />
            </div>

            <div className="flex">
              <div className="absolute w-[55px] h-[20px] top-[56px] left-[22px]">
                <p className="text-[7px]">Step 1</p>
                <p className="text-[9px] font-bold">Card Details</p>
              </div>
              <div className="absolute w-[58px] h-[20px] top-[56px] left-[129px]">
                <p className="text-[7px]">Step 2</p>
                <p className="text-[9px] font-bold">Form Review</p>
              </div>
              <div className="absolute w-[79px] h-[20px] top-[56px] left-[236px]">
                <p className="text-[7px]">Step 3</p>
                <p className="text-[9px] font-bold">Authenticate OTP</p>
              </div>
              <div className="absolute w-[56px] h-[20px] top-[56px] left-[348px]">
                <p className="text-[7px]">Step 4</p>
                <p className="text-[9px] font-bold">Create Code</p>
              </div>
            </div>

            <div>
              <div>
                <button className="absolute w-[45px] h-[12px] top-[84px] left-[22px] rounded-[8px] bg-green-500 text-white text-[8px] flex items-center justify-center">
                  Complete
                </button>
              </div>
              <div>
                <button className="absolute w-[45px] h-[12px] top-[84px] left-[129px] rounded-[8px] bg-green-500 text-white text-[8px] flex items-center justify-center">
                  Complete
                </button>
              </div>
              <div>
                <button className="absolute w-[45px] h-[12px] top-[84px] left-[236px] rounded-[8px] bg-blue-500 text-white text-[8px] flex items-center justify-center">
                  In Progress
                </button>
              </div>
              <div>
                <button className="absolute w-[36px] h-[12px] top-[84px] left-[348px] rounded-[8px] bg-gray-500 text-white text-[8px] flex items-center justify-center">
                  Pending
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute w-[197px] h-[145px] top-[198px] left-[342px] rounded-[12px] bg-white dark:bg-gray-700">

          <div className="relative w-full h-full">


            <div className="flex">
              <img className="absolute w-[24px] h-[24px] top-[19px] left-[14px] rounded-[8px]"
                src={BasicDetails} alt="" />

              <p className="absolute top-[25px] left-[47px] text-[10px]">
                Card Details
              </p>

              <button className="absolute top-[25px] left-[130px] w-[55px] h-[16px] rounded-[8px] bg-green-500 text-white text-[8px] flex items-center justify-center">
                Completed
              </button>
            </div>


            <div className="absolute top-[45px] left-[23px] w-[190px]">
              <img src={CompanyLine} alt="" />
            </div>


            <div className="flex">
              <img className="absolute w-[24px] h-[24px] top-[75px] left-[12px] rounded-full"
                src={PaymentDetails} alt="" />

              <p className="absolute top-[78px] left-[47px] text-[10px]">
                Product Details
              </p>

              <button className="absolute top-[78px] left-[130px] w-[55px] h-[16px] rounded-[8px] bg-yellow-500 text-white text-[8px] flex items-center justify-center">
                In Progress
              </button>
            </div>


            <div>
              <p className="absolute top-[100px] left-[47px] w-[120px] text-[8px] leading-tight">
                Application and forms will go through a step by step review process.
              </p>
            </div>

          </div>
        </div>

        <div className="absolute w-[197px] h-[205px] top-[375px] left-[342px] rounded-[12px] bg-white dark:bg-gray-700 p-3 flex flex-col">

          <div className="mb-2">
            <img className='bg-blue-900 w-7 h-7 rounded-xl' src={Application} alt="" />
          </div>


          <p className="text-[10px] text-gray-400">STEP 2</p>

          <p className="text-sm font-bold text-black dark:text-white">
            Application Review
          </p>

          <p className="text-[10px] text-gray-400 mb-2">
            Review process
          </p>


          <div className="bg-blue-600 p-2 rounded text-white mt-auto">
            <p className="text-[9px] opacity-80">TIME REMAINING</p>

            <p className="text-sm font-bold">48 Hours</p>

            <div className="bg-white/30 h-[3px] rounded mt-1">
              <div className="bg-white h-[3px] w-[35%] rounded"></div>
            </div>
          </div>

        </div>

        <div className="absolute w-[201px] h-[382px] top-[198px] left-[571px] rounded-[12px] bg-white dark:bg-gray-700 p-3">

          <div className="flex flex-col h-full">

            <div className="flex items-center gap-3 mb-3">
              <img src={Amount} alt="" />

              <div className="flex flex-col">
                <p className="text-[10px] text-gray-400">STEP 4/4</p>
                <p className="text-sm font-bold text-black dark:text-white">
                  Payment Details
                </p>
              </div>
            </div>


            <div className="h-[2px] bg-blue-600 mb-2 "></div>
            <div><p className="text-[10px] font-bold mb-2 ">Card Details</p></div>

            <input
              className="w-full p-2 mb-2 rounded bg-gray-100 dark:bg-gray-600 outline-none text-[10px]" placeholder="Name" />


            <div className="flex items-center gap-2 mb-2 bg-gray-100 dark:bg-gray-600 p-2 rounded">
              <img src={Card} alt="" className="w-4 h-3" />
              <input
                className="w-full bg-transparent outline-none text-[10px]" placeholder="1234 5678 |"/>
            </div>

            
            <div className="flex gap-1  mb-3">
              <input
                className="flex p-2 rounded bg-gray-100 dark:bg-gray-600 outline-none text-[10px] w-[78px] h-[30px]"  placeholder="Expiry"/>
              <input
                className="flex p-2 rounded bg-gray-100 dark:bg-gray-600 outline-none text-[10px] w-[78px] h-[30px]" placeholder="CVV" />
            </div>
            <div><p className="text-[10px] font-bold mb-2 ">Address Details</p></div>
            <div className="flex items-center gap-2 mb-2 bg-gray-100 dark:bg-gray-600 p-2 rounded">

              <input
                className="w-full bg-transparent outline-none text-[10px]" placeholder="Street Address" />
            </div>

            
            <div className="flex gap-1  mb-3">
              <input
                className="flex p-2 rounded bg-gray-100 dark:bg-gray-600 outline-none text-[10px] w-[78px] h-[30px]" placeholder="City" />
              <input
                className="flex p-2 rounded bg-gray-100 dark:bg-gray-600 outline-none text-[10px] w-[78px] h-[30px]"  placeholder="State" />
            </div>

            
            <div className="flex gap-2 mt-auto">

             
              <button className="flex-1 flex items-center justify-center gap-1 border rounded p-2 text-[10px] text-black dark:text-white">
                <img src={LeftArrow} alt="" className="w-3 h-3" />
                Previous
              </button>

             
              <button className="flex-1 flex items-center justify-center gap-1 bg-blue-600 text-white rounded p-2 text-[10px]">
                Next
                <img src={RightArrow} alt="" className="w-3 h-3" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default PaymentPage