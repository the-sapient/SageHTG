import { useState } from 'react';
import { Product } from './types';
import { PRODUCTS_DATA } from './data/products';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HTGProductView } from './components/HTGProductView';
import { JoinModal } from './components/JoinModal';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);

  const htgProduct = PRODUCTS_DATA['profit-playbook'];

  const handleOpenCheckout = (prod?: Product) => {
    const targetProduct = prod || htgProduct;
    if (targetProduct.link) {
      window.open(targetProduct.link, '_blank', 'noopener,noreferrer');
    } else {
      setCheckoutProduct(targetProduct);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-bonewhite selection:bg-embergold selection:text-obsidian font-sans">
      
      {/* Top Navbar */}
      <Navbar
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenCheckout={() => handleOpenCheckout(htgProduct)}
      />

      {/* Main Dedicated Landing Page */}
      <main className="transition-opacity duration-300">
        <HTGProductView
          product={htgProduct}
          onSwitchView={() => {}}
          onOpenCheckout={handleOpenCheckout}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenCheckout={() => handleOpenCheckout(htgProduct)}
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
