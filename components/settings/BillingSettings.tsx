'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  description: string;
}

const invoices: Invoice[] = [
  {
    id: '1',
    date: '2024-06-01',
    amount: 99,
    status: 'paid',
    description: 'Premium Plan - June 2024',
  },
  {
    id: '2',
    date: '2024-05-01',
    amount: 99,
    status: 'paid',
    description: 'Premium Plan - May 2024',
  },
  {
    id: '3',
    date: '2024-04-01',
    amount: 99,
    status: 'paid',
    description: 'Premium Plan - April 2024',
  },
];

export default function BillingSettings() {
  const [showAddPaymentMethod, setShowAddPaymentMethod] = useState(false);
  const [autoRenew, setAutoRenew] = useState(true);

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-lg p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white">Premium Plan</h3>
            <p className="text-slate-300 mt-2">$99/month • Renews on July 1, 2024</p>
            <p className="text-slate-400 text-sm mt-1">Includes unlimited referral links, advanced analytics, and priority support</p>
          </div>
          <Button variant="outline" className="border-blue-500/50 hover:bg-blue-500/10 text-blue-300 bg-transparent">
            Upgrade/Downgrade
          </Button>
        </div>
      </div>

      {/* Auto-Renewal */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Auto-Renewal</h3>
            <p className="text-slate-400 text-sm mt-1">Your subscription will automatically renew</p>
          </div>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={autoRenew}
              onChange={(e) => setAutoRenew(e.target.checked)}
              className="w-5 h-5 rounded bg-white/10 border-white/20 cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Payment Methods</h3>
          <Button
            onClick={() => setShowAddPaymentMethod(!showAddPaymentMethod)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            Add Payment Method
          </Button>
        </div>

        {/* Current Payment Method */}
        <div className="p-4 bg-white/5 border border-white/10 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl">💳</div>
            <div>
              <p className="font-medium text-white">Visa ending in 4242</p>
              <p className="text-sm text-slate-400">Expires 12/2026</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-green-500/10 text-green-300 rounded-full text-xs font-semibold">
            Default
          </span>
        </div>

        {/* Add Payment Method Form */}
        {showAddPaymentMethod && (
          <form className="space-y-4 p-4 bg-white/5 border border-white/10 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">CVC</label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                Add Card
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAddPaymentMethod(false)}
                className="border-white/10 hover:bg-white/5 text-slate-300"
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* Billing History */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Billing History</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Description</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Amount</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-white text-sm">{invoice.date}</td>
                  <td className="px-4 py-3 text-slate-300 text-sm">{invoice.description}</td>
                  <td className="px-4 py-3 text-white font-semibold">${invoice.amount}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        invoice.status === 'paid'
                          ? 'bg-green-500/10 text-green-300'
                          : invoice.status === 'pending'
                            ? 'bg-yellow-500/10 text-yellow-300'
                            : 'bg-red-500/10 text-red-300'
                      }`}
                    >
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-red-400">Cancel Subscription</h3>
        <p className="text-slate-300 text-sm">
          If you cancel your subscription, you will lose access to all premium features at the end of the current billing period.
        </p>
        <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold">
          Cancel Subscription
        </Button>
      </div>
    </div>
  );
}
