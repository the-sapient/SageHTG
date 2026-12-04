import { useState } from 'react';
import { Product } from './types';
import { PRODUCTS_DATA } from './data/products';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HTGProductView } from './components/HTGProductView';
import { JoinModal } from './components/JoinModal';
import { CheckoutModal } from './components/CheckoutModal';
import { scrollToSection } from './utils/scroll';

export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);

  const htgProduct = PRODUCTS_DATA['profit-playbook'];

  // Route every order / enrollment CTA directly to the Payment Section first
  const handleGoToPayment = () => {
    scrollToSection('payment');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-obsidian text-bonewhite selection:bg-embergold selection:text-obsidian font-sans">
      
      {/* Top Navbar */}
      <Navbar
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenCheckout={handleGoToPayment}
      />

      {/* Main Dedicated Landing Page */}
      <main className="transition-opacity duration-300">
        <HTGProductView
          product={htgProduct}
          onSwitchView={() => {}}
          onOpenCheckout={handleGoToPayment}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenCheckout={handleGoToPayment}
      />

      {/* Join Community Modal */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        product={checkoutProduct}
        isOpen={!!checkoutProduct}
        onClose={() => setCheckoutProduct(null)}
      />

    </div>
  );
}
