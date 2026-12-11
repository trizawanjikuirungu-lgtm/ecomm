import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, money } from '../api'

export default function Cart({ cart, user, updateQuantity, removeFromCart, clearCart }) {
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const navigate = useNavigate()

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  async function placeOrder(e) {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      await api('/orders/', {
        method: 'POST',
        body: JSON.stringify({
          phone,
          address,
          cart: cart.map((item) => ({ product: item.id, quantity: item.quantity })),
        }),
      })
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  if (cart.length === 0) {
    return <p>Your cart is empty. <Link to="/">Continue shopping</Link></p>
  }

  return (
    <>
      <h2>Your Cart</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{money(item.price)}</td>
                <td>
                  <input
                    type="number"
                    className="qty"
                    min="1"
                    max={item.stock}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                  />
                </td>
                <td>{money(item.price * item.quantity)}</td>
                <td>
                  <button className="link-button danger" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>Total: {money(total)}</h3>

      {user ? (
        <form className="form" onSubmit={placeOrder}>
          <h3>Delivery details</h3>
          <p className="muted">Payment is made on delivery.</p>
          <label>
            Phone number
            <input
              type="tel"
              pattern="0[17][0-9]{8}"
              placeholder="0712345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>
          <label>
            Delivery address
            <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={sending}>
            {sending ? 'Placing order...' : 'Place order'}
          </button>
        </form>
      ) : (
        <p>Please <Link to="/login">login</Link> to place your order.</p>
      )}
    </>
  )
}
