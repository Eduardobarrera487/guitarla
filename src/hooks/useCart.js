import { useState, useEffect, useMemo } from 'react'
import { db } from '../data/db.js'
function useCart() {
    
    const initialCart = () => {
    const storedCart = localStorage.getItem('cart')
    return storedCart ? JSON.parse(storedCart) : []
  }
  
  const [data] = useState(db)
  const [cart, setCart] = useState(initialCart)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))

  }, [cart])

  function addToCart(item) {

    const itemExist = cart.findIndex(cartItem => cartItem.id === item.id)
    console.log(itemExist)
    if(itemExist >= 0) {
      const updatedCart = [...cart]
      updatedCart[itemExist].quantity++
      setCart(updatedCart)
      console.log(cart)
    }else{
      item.quantity = 1
      setCart(prevCart => [...prevCart, item])
      console.log(cart)
    }
    
  }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  function increaseQuantity(id) {

    const updatedCart = cart.map(item => {
      if(item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1
        }
      }
      return item
    })

    setCart(updatedCart)
  }

  function decreaseQuantity(id){
    const updatedCart = cart.map(item => {
      if(item.id === id) {
        if(item.quantity > 1) {
          return {
            ...item,
            quantity: item.quantity - 1
          }
        } else if(item.quantity === 1) {
          return {
            ...item,
            quantity: 0
          }
        }
      }
      return item
    })

    setCart(updatedCart)
  }

  function clearCart() {
    setCart([])
  }
  //State derivado
    const isEmpty = useMemo (() => cart.length === 0, [cart]) 
    const cartTotal = useMemo (() => cart.reduce((total, item) => total + (item.price * item.quantity), 0), [cart])

    return {
        data,
        cart,
        setCart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        isEmpty,
        cartTotal
    }
}

export default useCart;