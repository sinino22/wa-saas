'use client'

export default function UpgradeButton() {

  const handlePay = async () => {
    const res = await fetch('/api/midtrans', {
      method: 'POST'
    })

    const { token } = await res.json()

    window.snap.pay(token, {
      onSuccess: function(result) {
        alert("Payment success")
      },
      onPending: function(result) {
        alert("Waiting payment")
      },
      onError: function(result) {
        alert("Payment failed")
      },
      onClose: function() {
        alert("Kamu belum bayar")
      }
    })
  }

  return (
    <button
      onClick={handlePay}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Upgrade ke Pro
    </button>
  )
}
