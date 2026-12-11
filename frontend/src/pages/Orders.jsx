import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, money } from '../api'

export default function Orders({ user }) {
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) {
      api('/orders/').then(setOrders).catch((err) => setError(err.message))
    }
  }, [user])

  if (!user) return <p>Please <Link to="/login">login</Link> to see your orders.</p>
  if (error) return <p className="error">{error}</p>
  if (!orders) return <p>Loading...</p>
  if (orders.length === 0) return <p>You have no orders yet.</p>

  return (
    <>
      <h2>My Orders</h2>
      {orders.map((order) => (
        <div className="order" key={order.id}>
          <h3>Order #{order.id}</h3>
          <p className="muted">
            {new Date(order.created_at).toLocaleString()} - <span className="status">{order.status}</span>
          </p>
          <ul>
            {order.items.map((item, index) => (
              <li key={index}>
                {item.quantity} x {item.name} @ {money(item.price)}
              </li>
            ))}
          </ul>
          <p>Deliver to: {order.address} ({order.phone})</p>
          <p className="price">Total: {money(order.total)}</p>
        </div>
      ))}
    </>
  )
}
