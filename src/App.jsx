import { createRef, useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Guitar from './components/Guitar.jsx'
import { db } from './data/db.js'

function App() {
  const initialCart = () => {
    const storedCart = localStorage.getItem('cart')
    return storedCart ? JSON.parse(storedCart) : []
  }

  const [data, setData] = useState(db)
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

  
  return (
    <>
      <Header 
        cart = {cart}
        removeFromCart = {removeFromCart}
        increaseQuantity = {increaseQuantity}
        decreaseQuantity = {decreaseQuantity}
        clearCart = {clearCart}
      />
      

      <main className="container-xl mt-5">
          <h2 className="text-center">Nuestra Colección</h2>

          <div className="row mt-5">
            {data.map((guitar)=> (
              <Guitar
                key={guitar.id}
                guitar = {guitar}
                setCart = {setCart}
                addToCart = {addToCart}
              />
              ))}
            
            


            
          </div>
      </main>


      <footer className="bg-dark mt-5 py-5">
          <div className="container-xl">
              <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
          </div>
      </footer>

    </>
  )
}

export default App
