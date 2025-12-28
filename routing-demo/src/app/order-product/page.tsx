"use client"
import { useRouter } from "next/navigation"

export default function OrderProduct() {
  const router = useRouter()
  const handleClick = () => {
    alert('Order placed!');
    // router.push('/');
    router.replace('/'); // Replace the current entry in the history stack
  }
  return (
    <>
      <h1>Order product</h1>
      <button onClick={handleClick}>Place Order</button>
    </>
  )
}