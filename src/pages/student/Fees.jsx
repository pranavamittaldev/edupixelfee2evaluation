import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from '../../components/Modal'
import PageBanner from '../../components/PageBanner'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { FEE_ROWS, PAYMENT_METHODS, STARTING_TRANSACTIONS, formatINR } from '../../data/fees'
import { playSound } from '../../utils/sound'
import { logActivity } from '../../utils/storage'

// Pretend bank: returns a Promise that resolves (approved) or rejects
// (declined) after 2.2 seconds, like a real network request would.
function processBankTransaction(amount, method, forceFailure) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (forceFailure) {
        reject(
          new Error(
            'Bank Gateway Error [ERR-503]: Insufficient funds or server timeout. Transaction declined by issuer bank.',
          ),
        )
      } else {
        resolve({
          transactionId: 'TXN-' + Math.floor(1000000 + Math.random() * 9000000),
          amount,
          method,
          date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
        })
      }
    }, 2200)
  })
}

const PAID_BADGE = <span className="pixel-badge bg-primary text-white">✓ PAID</span>
const PENDING_BADGE = <span className="pixel-badge pixel-badge-gold">PENDING DUES</span>

export default function Fees() {
  const { user } = useAuth()
  const showToast = useToast()

  // Saved in localStorage so they survive a refresh
  const [isPaid, setIsPaid] = useLocalStorage('edupixel_semester3_dues_paid', false)
  const [transactions, setTransactions] = useLocalStorage('edupixel_fee_transactions', STARTING_TRANSACTIONS)

  // Only needed while the page is open
  const [simulateFailure, setSimulateFailure] = useState(false)
  const [showPayModal, setShowPayModal] = useState(false)
  const [method, setMethod] = useState(PAYMENT_METHODS[0].value)
  const [isProcessing, setIsProcessing] = useState(false)
  const [receipt, setReceipt] = useState(null) // the transaction shown in the receipt popup

  // useMemo: work out the amount due only when the fee rows change, not on every render
  const pendingAmount = useMemo(
    () => FEE_ROWS.filter((row) => row.pending).reduce((total, row) => total + row.amount, 0),
    [],
  )
  const amountDue = isPaid ? 0 : pendingAmount

  function openPaymentModal() {
    if (isPaid) {
      showToast('All fees are already paid! No outstanding dues.', 'info')
      return
    }
    setShowPayModal(true)
  }

  // async/await version of .then() / .catch()
  async function handlePayment() {
    setIsProcessing(true)
    showToast('Initiating asynchronous bank connection...', 'info', 'PROMISE CREATED')

    try {
      const result = await processBankTransaction(pendingAmount, method, simulateFailure)

      // Promise resolved: payment approved
      setIsPaid(true)
      setTransactions([result, ...transactions])
      logActivity('Fee Dues Paid', `Paid ₹${pendingAmount} via ${method} (${result.transactionId})`, user.name)
      setShowPayModal(false)
      playSound('coin')
      showToast(
        `✓ Payment approved! Transaction ID: ${result.transactionId}. Dues cleared to ₹0.00.`,
        'success',
        'PAYMENT SUCCESSFUL',
      )
      setReceipt(result)
    } catch (error) {
      // Promise rejected: payment declined
      showToast(error.message, 'error', 'PROMISE REJECTED')
    } finally {
      setIsProcessing(false)
    }
  }

  function resetFeeDues() {
    setIsPaid(false)
    showToast(`Fee status reset: ${formatINR(pendingAmount)} dues are now pending again for testing.`, 'info', 'RESET DUES')
  }

  return (
    <>
      <PageBanner
        badge="Treasury & Bank Gateway"
        badgeClass="pixel-badge pixel-badge-gold"
        title="Fees & Payments Portal"
        subtitle="Fee breakdown, asynchronous bank payment gateway (Promise API), and official receipts."
      >
        <Link to="/student" className="btn-pixel">
          &larr; Back to Dashboard
        </Link>
      </PageBanner>

      <main className="flex-grow max-w-6xl w-full mx-auto p-6 my-6 space-y-8">
        {/* Account status summary */}
        <div className="pixel-card bg-surface-container-low flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className={isPaid ? 'pixel-badge pixel-badge-gold text-xs' : 'pixel-badge bg-error text-white text-xs'}>
              Semester 3 — Pending Dues
            </span>
            <h2 className={isPaid ? 'text-3xl font-bold text-primary mt-1' : 'text-3xl font-bold text-on-bg mt-1'}>
              {isPaid ? 'Tuition & Campus Dues: ALL CLEAR' : `Computer Science Dues: ${formatINR(pendingAmount)} PENDING`}
            </h2>
            <p className="text-on-surface-variant text-sm font-mono mt-1">
              {isPaid
                ? 'All Semester 3 dues cleared successfully. No pending balance due.'
                : 'Exam registration, advanced lab consumables & academic society fees due before semester final exams.'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
            <div className="text-right">
              <span className="text-xs font-mono text-outline block mb-1">Payable Balance</span>
              <span
                className={
                  isPaid ? 'pixel-badge pixel-badge-gold text-2xl px-4 py-1' : 'pixel-badge bg-error text-white text-2xl px-4 py-1'
                }
              >
                {formatINR(amountDue)} DUE
              </span>
            </div>
            {isPaid ? (
              <button disabled className="btn-pixel py-3 px-5 text-lg opacity-60 cursor-not-allowed">
                <span>✓</span> All Dues Paid
              </button>
            ) : (
              <button
                onClick={openPaymentModal}
                className="btn-pixel py-3 px-5 text-lg flex items-center gap-2 whitespace-nowrap"
              >
                <span>💳</span> Pay Online Now
              </button>
            )}
          </div>
        </div>

        {/* Test controls */}
        <div className="pixel-card bg-surface border-4 border-secondary p-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <span className="pixel-badge pixel-badge-blue text-xs">🛡️ Gateway Sandbox & Diagnostics</span>
              <h4 className="text-xl font-bold text-secondary uppercase mt-1">Real-Time Asynchronous Payment Engine</h4>
              <p className="text-xs text-on-surface-variant font-mono">
                Non-blocking asynchronous clearance with automatic ledger sync, encrypted tokens, and network fallback
                recovery.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold uppercase flex items-center gap-1 cursor-pointer bg-surface-container-highest px-3 py-2 border-2 border-on-surface hover:bg-surface-container transition-colors">
                <input
                  type="checkbox"
                  className="cursor-pointer"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                />
                <span>Simulate Network Timeout</span>
              </label>
              <button onClick={resetFeeDues} className="btn-pixel btn-pixel-secondary text-xs py-2 px-3">
                Reset Balance
              </button>
            </div>
          </div>
        </div>

        {/* Fee breakdown table */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-primary uppercase">Semester 3 Fee Structure Breakdown</h3>
            <span className="pixel-badge">Academic Year 2026</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '50%' }}>Fee Component</th>
                <th style={{ width: '25%' }}>Amount (INR)</th>
                <th style={{ width: '25%' }}>Payment Status</th>
              </tr>
            </thead>
            <tbody>
              {FEE_ROWS.map((row) => (
                <tr key={row.name}>
                  <td className="font-bold">{row.name}</td>
                  <td className={row.pending ? 'font-mono font-bold text-primary' : 'font-mono'}>{formatINR(row.amount)}</td>
                  <td>{row.pending && !isPaid ? PENDING_BADGE : PAID_BADGE}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Payment history */}
        <div className="pixel-card bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-on-surface">
            <h3 className="text-3xl font-bold text-secondary uppercase">Payment History & Receipts</h3>
            <span className="pixel-badge pixel-badge-blue">Official Bank Ledger</span>
          </div>

          <table className="pixel-table">
            <thead>
              <tr>
                <th style={{ width: '20%' }}>Transaction ID</th>
                <th style={{ width: '25%' }}>Payment Date</th>
                <th style={{ width: '20%' }}>Amount Paid</th>
                <th style={{ width: '15%' }}>Method</th>
                <th style={{ width: '20%' }}>Official Receipt</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.transactionId}>
                  <td className="font-mono font-bold text-xs text-primary">{tx.transactionId}</td>
                  <td>{tx.date}</td>
                  <td className="font-mono font-bold text-primary">{formatINR(tx.amount)}</td>
                  <td>
                    <span className="pixel-badge text-xs">{tx.method}</span>
                  </td>
                  <td>
                    <button onClick={() => setReceipt(tx)} className="btn-pixel text-xs py-1 px-3">
                      View Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Payment popup */}
      {showPayModal && (
        <Modal
          title="💳 Central Bank Payment Gateway"
          onClose={() => !isProcessing && setShowPayModal(false)}
          footer={
            <>
              {!isProcessing && (
                <button
                  type="button"
                  className="btn-pixel btn-pixel-secondary text-sm py-2 px-4"
                  onClick={() => setShowPayModal(false)}
                >
                  Cancel
                </button>
              )}
              <button
                type="button"
                className={isProcessing ? 'btn-pixel text-sm py-2 px-4 opacity-50 cursor-not-allowed' : 'btn-pixel text-sm py-2 px-4'}
                disabled={isProcessing}
                onClick={handlePayment}
              >
                {isProcessing ? 'Processing with Bank...' : `Authorize & Pay ${formatINR(pendingAmount)}`}
              </button>
            </>
          }
        >
          <div className="space-y-4 text-left">
            <div className="bg-surface-container-highest p-3 border-2 border-on-surface">
              <span className="text-xs uppercase font-mono block text-on-surface-variant">Outstanding Payment</span>
              <div className="text-3xl font-bold text-primary">{formatINR(pendingAmount)}</div>
              <p className="text-xs text-on-surface-variant font-mono mt-1">Student: {user.name} | CSE 3rd Sem</p>
            </div>

            <div>
              <label htmlFor="payment-method" className="block font-bold text-xs uppercase mb-1">
                Select Bank Payment Channel
              </label>
              <select
                id="payment-method"
                className="pixel-input mb-0"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                disabled={isProcessing}
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-surface-container p-3 border border-on-surface text-xs font-mono">
              🔒 Protected with 256-bit SSL Banking Encryption. All transactions are logged in the student ledger.
            </div>

            {isProcessing && (
              <div className="text-center py-4 space-y-2">
                <div className="inline-block animate-spin font-bold text-3xl">⏳</div>
                <p className="font-bold text-secondary uppercase text-sm animate-pulse">
                  Contacting Inter-Bank Clearance Network...
                </p>
                <p className="text-xs text-on-surface-variant font-mono">
                  Awaiting 256-Bit SSL Handshake & Token Authorization
                </p>
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Receipt popup */}
      {receipt && (
        <Modal
          title="📄 Official Payment Receipt"
          onClose={() => setReceipt(null)}
          footer={
            <>
              <button
                type="button"
                className="btn-pixel btn-pixel-secondary text-sm py-2 px-4"
                onClick={() => setReceipt(null)}
              >
                Close
              </button>
              <button type="button" className="btn-pixel text-sm py-2 px-4" onClick={() => window.print()}>
                Print Receipt
              </button>
            </>
          }
        >
          <div className="bg-surface p-4 border-2 border-on-surface space-y-3 font-mono text-left">
            <div className="flex justify-between items-start border-b-2 border-on-surface pb-3">
              <div>
                <div className="text-xl font-bold font-sans text-primary">EDUPIXEL ACADEMY</div>
                <div className="text-xs">Official Treasury e-Receipt</div>
              </div>
              <span className="pixel-badge bg-primary text-white text-xs">PAID & VERIFIED</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-on-surface-variant block">Receipt / TXN:</span>
                <strong className="text-primary">{receipt.transactionId}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Date of Payment:</span>
                <strong>{receipt.date}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Student Name:</span>
                <strong>{user.name}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Roll & Program:</span>
                <strong>{user.roll} (CSE 3rd Sem)</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Payment Mode:</span>
                <strong>{receipt.method}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Total Amount Paid:</span>
                <strong className="text-sm text-primary">{formatINR(receipt.amount)}</strong>
              </div>
            </div>

            <div className="border-t-2 border-dashed border-on-surface pt-2 text-[10px] text-center text-on-surface-variant">
              ✓ Digitally Signed & Encrypted by EduPixel Treasury Controller.
              <br />
              No physical signature required. Valid for Income Tax 80E Rebate.
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}
