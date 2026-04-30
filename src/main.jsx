import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import CartContent from './Components/CartContent/CartContent.jsx'
import App from './App.jsx'
import PrivacyPolicy from './Components/PrivacyPolicy/PrivacyPolicy.jsx'
import ShippingPolicy from './Components/ShippingPolicy/ShippingPolicy.jsx'
import ContactInformation from './Components/ContactInformation/ContactInformation.jsx'
import ContactPage from './Components/ContactPage/ContactPage.jsx'
import TermsOfService from './Components/TermsOfService/TermsOfService.jsx'
import RefundPolicy from './Components/RefundPolicy/RefundPolicy.jsx'
import Mayorista from './Components/Mayorista/Mayorista.jsx'
import Checkout from './Components/Checkout/Checkout.jsx'
import ContextProvider from './Context/Context.jsx'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },

  {
    path: '/cart',
    element: <CartContent />,
  },
  {
    path: '/policies/privacy-policy',
    element: <PrivacyPolicy />,
  },
  {
    path: '/policies/shipping-policy',
    element: <ShippingPolicy />,
  },
  {
    path: '/contacto',
    element: <ContactPage />,
  },
  {
    path: '/policies/contact-information',
    element: <ContactInformation />,
  },
  {
    path: '/policies/terms-of-service',
    element: <TermsOfService />,
  },
  {
    path: '/policies/refund-policy',
    element: <RefundPolicy />,
  },
  {
    path: '/mayorista',
    element: <Mayorista />,
  },
  {
    path: '/checkout',
    element: <Checkout />,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContextProvider>
      <RouterProvider router={router} />
    </ContextProvider>
  </StrictMode>,
)
