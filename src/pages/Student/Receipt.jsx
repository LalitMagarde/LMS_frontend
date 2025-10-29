import React, { useState } from 'react'

const Receipt = () => {
  
  //    return (
  //   <div className="flex justify-center items-center min-h-screen bg-gray-50 p-6">
  //     <div className="bg-white shadow-md rounded-2xl p-8 max-w-md w-full border border-gray-200">
  //       <h1 className="text-2xl font-bold text-center mb-6">Payment Receipt</h1>

  //       <div className="space-y-4 text-gray-700">
  //         <div className="flex justify-between border-b pb-2">
  //           <span className="font-medium">Transaction ID:</span>
  //           {/* <span>{transactionId}</span> */}
  //         </div>

  //         <div className="flex justify-between border-b pb-2">
  //           <span className="font-medium">Course:</span>
  //           {/* <span>{course}</span> */}
  //         </div>

  //         <div className="flex justify-between border-b pb-2">
  //           <span className="font-medium">Price:</span>
  //           {/* <span>₹{price} || 0</span> */}
  //         </div>

  //         <div className="flex justify-between border-b pb-2">
  //           <span className="font-medium">Date & Time:</span>
  //           {/* <span>{new Date(date).toLocaleString()}</span> */}
  //         </div>
  //       </div>

  //       <div className="mt-6 text-center">
  //         <button
  //           onClick={() => window.print()}
  //           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition duration-200"
  //         >
  //           Download / Print
  //         </button>
  //       </div>
  //     </div>
  //   </div>
  // );

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Background Section */}
      <div
        className={`transition-all duration-300 ${
          isOpen ? "blur-sm pointer-events-none" : ""
        }`}
      >
        <h1 className="text-2xl font-bold text-center mt-10">
          Welcome to My Website
        </h1>
        <p className="text-center mt-4">Click below to open the popup.</p>
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Open Popup
          </button>
        </div>
      </div>

      {/* Popup Section */}
      {isOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-lg p-6 w-80 text-center">
            <h2 className="text-xl font-semibold mb-4">This is a Popup!</h2>
            <p className="mb-4">Your background is blurred 😎</p>
            <button
              onClick={() => setIsOpen(false)}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );

}

export default Receipt