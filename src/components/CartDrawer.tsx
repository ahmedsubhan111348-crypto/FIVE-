import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, Copy, Check } from 'lucide-react';
import { CartItem, CustomerDetails } from '../types/restaurant';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { DishVisual } from './DishVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [copied, setCopied] = useState(false);
  const [orderSentNotice, setOrderSentNotice] = useState(false);

  const totalItems = cart.reduce((acc, c) => acc + c.quantity, 0);
  const totalBill = cart.reduce((acc, c) => acc + c.item.price * c.quantity, 0);

  const buildOrderMessage = () => {
    const lines: string[] = [
      `*NEW ORDER — ${RESTAURANT_CONFIG.brandName}*`,
      '--------------------------------',
      ...cart.map(
        (c, index) =>
          `${index + 1}. ${c.item.name} × ${c.quantity} = ${RESTAURANT_CONFIG.currency} ${
            c.item.price * c.quantity
          }`
      ),
      '--------------------------------',
      `*Total Bill: ${RESTAURANT_CONFIG.currency} ${totalBill}*`,
    ];

    if (customer.name.trim() || customer.phone.trim() || customer.address.trim()) {
      lines.push('');
      lines.push('*Customer Details:*');
      if (customer.name.trim()) lines.push(`Name: ${customer.name.trim()}`);
      if (customer.phone.trim()) lines.push(`Phone: ${customer.phone.trim()}`);
      if (customer.address.trim()) lines.push(`Address: ${customer.address.trim()}`);
    }

    if (customer.notes.trim()) {
      lines.push(`Notes: ${customer.notes.trim()}`);
    }

    lines.push('');
    lines.push('Please confirm my order. Thank you!');
    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildOrderMessage()
  )}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted frames
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/45 dark:bg-black/75 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            aria-label="Shopping Cart Drawer"
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-md liquid-glass border-l border-[#E9C78C]/50 dark:border-white/15 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#171717]/10 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E51B16] via-[#FF641F] to-[#FFB52E] flex items-center justify-center shadow-[0_0_20px_rgba(229,27,22,0.4)]">
                  <ShoppingBag className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-extrabold tracking-wide text-[#171717] dark:text-white leading-none">
                    YOUR ORDER BAG
                  </h2>
                  <p className="text-xs text-[#686868] dark:text-[#C8C8C8] mt-1 tabular-nums">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/[0.06] border border-[#171717]/10 dark:border-white/12 flex items-center justify-center text-[#171717] dark:text-zinc-300 hover:bg-black/10 dark:hover:bg-white/12 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-[#FFF0E5] dark:bg-white/[0.05] border border-[#E9C78C]/60 dark:border-white/10 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#E51B16] dark:text-zinc-500" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#171717] dark:text-white">
                    YOUR BAG IS EMPTY
                  </h3>
                  <p className="mt-2 text-sm text-[#686868] dark:text-[#C8C8C8] max-w-xs">
                    Explore our crispy Zinger combos, Kabab Parathas, and Loaded Fries to start your order.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3.5">
                    {cart.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="flex gap-3.5 p-3.5 rounded-2xl bg-white/75 dark:bg-white/[0.04] border border-[#E9C78C]/45 dark:border-white/10 shadow-sm dark:shadow-none"
                      >
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#E9C78C]/40 dark:border-white/10">
                          <DishVisual item={item} />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#171717] dark:text-white leading-snug">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#686868] hover:text-[#E51B16] transition-colors p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 mt-2">
                            <span className="text-sm font-bold text-[#E51B16] dark:text-[#FFB52E] tabular-nums">
                              {RESTAURANT_CONFIG.currency} {item.price * quantity}
                            </span>

                            <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#FFF0E5] dark:bg-black/50 border border-[#E9C78C]/55 dark:border-white/12">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="w-7 h-7 rounded-md flex items-center justify-center text-[#171717] dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-[#171717] dark:text-white tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="w-7 h-7 rounded-md flex items-center justify-center bg-gradient-to-r from-[#E51B16] to-[#FF641F] text-white hover:brightness-110 transition-all cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Details */}
                  <div className="pt-4 border-t border-[#171717]/10 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-semibold tracking-wider text-[#171717] dark:text-zinc-300 uppercase">
                        Delivery Details (Optional)
                      </h3>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="text-xs text-[#686868] hover:text-[#E51B16] transition-colors cursor-pointer"
                      >
                        Clear Bag
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={customer.name}
                        onChange={(e) => setCustomer((p) => ({ ...p, name: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-black/45 border border-[#E9C78C]/55 dark:border-white/12 text-sm text-[#171717] dark:text-white placeholder:text-[#686868] focus:outline-none focus:border-[#E51B16] dark:focus:border-[#FFB52E]"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={customer.phone}
                        onChange={(e) => setCustomer((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-black/45 border border-[#E9C78C]/55 dark:border-white/12 text-sm text-[#171717] dark:text-white placeholder:text-[#686868] focus:outline-none focus:border-[#E51B16] dark:focus:border-[#FFB52E]"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Delivery Address / Street & Landmark"
                      value={customer.address}
                      onChange={(e) => setCustomer((p) => ({ ...p, address: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-black/45 border border-[#E9C78C]/55 dark:border-white/12 text-sm text-[#171717] dark:text-white placeholder:text-[#686868] focus:outline-none focus:border-[#E51B16] dark:focus:border-[#FFB52E]"
                    />
                    <textarea
                      rows={2}
                      placeholder="Spice level or special kitchen notes..."
                      value={customer.notes}
                      onChange={(e) => setCustomer((p) => ({ ...p, notes: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-black/45 border border-[#E9C78C]/55 dark:border-white/12 text-sm text-[#171717] dark:text-white placeholder:text-[#686868] focus:outline-none focus:border-[#E51B16] dark:focus:border-[#FFB52E] resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Summary & WhatsApp Checkout */}
            {cart.length > 0 && (
              <div className="px-6 py-5 bg-[#FFF9F5]/95 dark:bg-black/55 backdrop-blur-xl border-t border-[#E9C78C]/45 dark:border-white/12 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#686868] dark:text-[#C8C8C8]">
                    <span>Items ({totalItems})</span>
                    <span className="tabular-nums">
                      {RESTAURANT_CONFIG.currency} {totalBill}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-base font-bold text-[#171717] dark:text-white pt-1.5 border-t border-[#171717]/10 dark:border-white/10">
                    <span>Total Bill</span>
                    <span className="font-display text-3xl bg-gradient-to-r from-[#E51B16] to-[#FF641F] dark:from-[#FFB52E] dark:to-[#FF641F] bg-clip-text text-transparent tabular-nums">
                      {RESTAURANT_CONFIG.currency} {totalBill}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOrderSentNotice(true)}
                    className="liquid-shine w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-[#E51B16] via-[#FF641F] to-[#E51B16] text-white text-sm font-extrabold tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_28px_rgba(229,27,22,0.4)] hover:brightness-110 active:scale-[0.99] transition-all whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>CONFIRM ORDER ON WHATSAPP</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/80 dark:bg-white/[0.06] border border-[#E9C78C]/55 dark:border-white/12 text-[#171717] dark:text-zinc-300 text-xs font-medium hover:bg-white dark:hover:bg-white/12 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Order Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Formatted Order Text</span>
                      </>
                    )}
                  </button>
                </div>

                {orderSentNotice && (
                  <p className="text-xs text-center text-[#686868] dark:text-[#C8C8C8]">
                    WhatsApp opened with your order summary. Tap Send in WhatsApp to finalize.
                  </p>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
