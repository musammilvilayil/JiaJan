import { CartProvider } from './lib/cart'
import { Frame } from './ui/Frame'
import { Basket } from './ui/Basket'
import { Courtyard } from './chapters/Courtyard'
import { Trio } from './chapters/Trio'
import { Monsoon } from './chapters/Monsoon'
import { Story, Footer } from './chapters/Story'

/** One day in JiaJan's courtyard, morning to evening, seen from the veranda. */
export function App() {
  return (
    <CartProvider>
      <a className="skip" href="#tints">Skip to the shades</a>
      <Frame />
      <main>
        <Courtyard />
        <Trio />
        <Monsoon />
        <Story />
      </main>
      <Footer />
      <Basket />
    </CartProvider>
  )
}
