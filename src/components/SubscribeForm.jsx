import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { pricingOptions } from '../constants/Index'

const SubscribeForm = () => {
  const [selected, setSelected] = useState(pricingOptions[1]?.title || '')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const navigate = useNavigate()

  const [promoCode, setPromoCode] = useState('')
  const [promoMessage, setPromoMessage] = useState('')
  const [appliedPromo, setAppliedPromo] = useState(null)

  const handleCheckout = async (e) => {
    e.preventDefault()
    if (!email) {
      setStatus('error')
      return
    }

    setStatus('processing')
    setTimeout(() => {
      setStatus('success')
    }, 1200)
  }

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase()
    if (!code) {
      setPromoMessage('Enter a promo code')
      return
    }

    if (code === 'DISCOUNT10') {
      setAppliedPromo({ code, percent: 10 })
      setPromoMessage('Applied: 10% off')
    } else if (code === 'SAVE20') {
      setAppliedPromo({ code, percent: 20 })
      setPromoMessage('Applied: 20% off')
    } else {
      setAppliedPromo(null)
      setPromoMessage('Invalid promo code')
    }
  }

  return (
    <section className="max-w-4xl mx-auto p-6 relative">
     {/* Close Button */}
         <button
            onClick={() => navigate('/')}
            aria-label="Back to Home"
            className="absolute right-4 top-4 text-lg bg-neutral-800 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/40 transition ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            ✕
          </button>

      <h2 className="text-3xl font-bold mb-4">Choose a plan</h2>
      <p className="text-neutral-400 mb-6">
        Select a package below and enter your email to purchase.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {pricingOptions.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected(opt.title)}
            aria-pressed={selected === opt.title}
            className={`p-6 border rounded-lg text-left hover:shadow-lg transition
              ${
                selected === opt.title
                  ? 'ring-2 ring-orange-500 bg-neutral-900'
                  : 'border-neutral-700'
              }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-xl font-semibold">{opt.title}</div>

              {opt.Discount && (
                <div className="flex items-center gap-2">
                  <span
                    className={
                      selected === opt.title
                        ? 'gradientBadge'
                        : 'bg-neutral-800 text-neutral-300 px-3 py-1 rounded-full text-sm font-semibold'
                    }
                  >
                    {opt.Discount}
                  </span>
                  <span className="text-neutral-400 text-xs">
                    / Diwali sale
                  </span>
                </div>
              )}
            </div>

            <div className="text-2xl font-bold mb-2">
              {opt.price}
              <span className="text-neutral-400 text-sm"> /month</span>
            </div>

            <ul className="text-sm text-neutral-500">
              {opt.features.map((f, idx) => (
                <li key={idx}>• {f}</li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      <form
        onSubmit={handleCheckout}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="sm:col-span-2 p-3 rounded-lg border border-neutral-700 bg-transparent"
          required
        />

        <button
          type="submit"
          className="h-12 rounded-lg bg-orange-600 hover:bg-red-700 text-white font-semibold"
          disabled={status === 'processing'}
        >
          {status === 'processing'
            ? 'Processing…'
            : `Checkout (${selected}${appliedPromo ? ` — ${appliedPromo.percent}% off` : ''})`}
        </button>

        {/* Promo row */}
        <input
          type="text"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
          placeholder="Promo code"
          className="sm:col-span-2 p-3 rounded-lg border border-neutral-700 bg-transparent"
        />

        <button
          type="button"
          onClick={handleApplyPromo}
          className="h-12 rounded-lg bg-neutral-400 hover:bg-red-600 transition text-white font-semibold"
        >
          Apply
        </button>
      </form>

      <div className="mt-4 space-y-2">
        {promoMessage && (
          <div className={`${appliedPromo ? 'text-green-500' : 'text-yellow-400'}`}>
            {appliedPromo ? '🎉 ' : '⚠️ '}{promoMessage}
          </div>
        )}

        {status === 'success' && (
          <div className="text-green-500">
            ✅ Payment successful (demo)
          </div>
        )}
        {status === 'error' && (
          <div className="text-red-500">
            ⚠️ Please enter a valid email
          </div>
        )}
      </div>
    </section>
  )
}

export default SubscribeForm
