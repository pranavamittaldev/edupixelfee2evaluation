// Semester 3 fee structure. "pending: true" rows are the dues still to pay.
export const FEE_ROWS = [
  { name: 'Tuition Fee (Computer Science Engineering)', amount: 45000, pending: false },
  { name: 'Computer & Software Lab Maintenance Fee', amount: 6500, pending: false },
  { name: 'Final Semester Exam Registration & Portal Lab Fee', amount: 12000, pending: true },
  { name: 'Academic Guild & Hackathon Resource Allocation', amount: 6500, pending: true },
]

// Payments already made before this semester
export const STARTING_TRANSACTIONS = [
  { transactionId: 'TXN-9081237', date: '10 August 2026', amount: 51500, method: 'UPI Online' },
  { transactionId: 'TXN-8871204', date: '15 January 2026', amount: 55000, method: 'Net Banking' },
]

export const PAYMENT_METHODS = [
  { value: 'UPI Instant (GooglePay / PhonePe / Paytm)', label: '⚡ UPI Instant (VPA / QR)' },
  { value: 'Net Banking (HDFC / SBI / ICICI)', label: '🏛️ Net Banking (Priority Clearance)' },
  { value: 'Debit / Credit Card', label: '💳 Credit / Debit Card (Visa / MasterCard / RuPay)' },
]

// 18500 -> "₹ 18,500.00"
export function formatINR(amount) {
  return `₹ ${amount.toLocaleString('en-IN')}.00`
}
