import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export function DonationWidget() {
  const [step, setStep] = useState<1 | 2>(1);
  const [amount, setAmount] = useState('');
  const [donationType, setDonationType] = useState('General Charity');

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-md">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 1 ? 'bg-[#1FA6B8] text-white' : 'bg-[#4A2F1F] text-white'}`}>
            1
          </div>
          <span className={`text-sm ${step === 1 ? 'text-[#1FA6B8]' : 'text-[#4A2F1F]'}`}>Amount</span>
        </div>
        <ChevronRight className="text-gray-400" size={20} />
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 2 ? 'bg-[#1FA6B8] text-white' : 'bg-gray-300 text-white'}`}>
            2
          </div>
          <span className={`text-sm ${step === 2 ? 'text-[#1FA6B8]' : 'text-gray-400'}`}>Details</span>
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2 text-[#4A2F1F]">
              Donation Amount (PKR)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA6B8]"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#4A2F1F]">
              Donation For
            </label>
            <select
              value={donationType}
              onChange={(e) => setDonationType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA6B8] bg-white"
            >
              <option>Zakat</option>
              <option>Sadaqah</option>
              <option>General Charity</option>
            </select>
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full bg-[#4A2F1F] text-white py-3 rounded-full hover:bg-[#5c3a27] transition-colors flex items-center justify-center gap-2"
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-[#FFF3EA] p-6 rounded-lg border-2 border-[#D4A017]">
            <h3 className="text-lg mb-4 text-[#4A2F1F]">Bank Transfer Details</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Bank Name:</span>
                <span className="text-[#4A2F1F]">Meezan Bank</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Account Title:</span>
                <span className="text-[#4A2F1F] text-right">NOOR-E-HAYAT TRUST</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Account:</span>
                <span className="text-[#4A2F1F]">0114578698</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">IBAN:</span>
                <span className="text-[#4A2F1F]">PK44MEZN0010520114578698</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Branch Code:</span>
                <span className="text-[#4A2F1F]">1052</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#D4A017]">
              <p className="text-xs text-gray-600 italic">
                Online payment gateway coming soon. Please use these details for transfer.
              </p>
            </div>
          </div>

          <button
            onClick={() => setStep(1)}
            className="w-full bg-[#C14F1A] text-white py-3 rounded-full hover:bg-[#a34215] transition-colors"
          >
            Back to Amount
          </button>
        </div>
      )}
    </div>
  );
}
