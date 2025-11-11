import React, { useMemo, useState } from 'react';
import { CartItem } from '../types/Product';
import './ShoppingCart.css';
import { levelFor, maxRedeemablePoints, pointsToCLP } from '../utils/levelup';

type Props = {
  cartItems: CartItem[];
  onRemoveFromCart: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
  isOpen: boolean;
  onClose: () => void;

  discount: number;

  userPoints?: number;
  levelPoints?: number;
  onCheckout?: (info: {
    subtotal: number;
    bestPct: number;
    bestDiscount: number;
    redeemPoints: number;
    redeemCLP: number;
    total: number;
  }) => void;
};

export const ShoppingCart: React.FC<Props> = ({
  cartItems,
  onRemoveFromCart,
  onUpdateQuantity,
  isOpen,
  onClose,
  discount,
  userPoints = 0,
  levelPoints = 0,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = useMemo(
    () => cartItems.reduce((t, it) => t + it.price * it.quantity, 0),
    [cartItems]
  );

  const level = levelFor(levelPoints);
  const duocPct = Math.round(discount * 100);
  const bestPct = Math.max(duocPct, level.discountPct);
  const bestDiscount = Math.floor(subtotal * (bestPct / 100));

  const [redeemPoints, setRedeemPoints] = useState(0);
  const maxRedeem = maxRedeemablePoints(subtotal - bestDiscount, userPoints);
  const redeemCLP = pointsToCLP(redeemPoints);

  const total = Math.max(0, subtotal - bestDiscount - redeemCLP);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="shopping-cart tienda-cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Mi Carrito</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <span className="empty-icon">🫙</span>
              <p>Tu carrito está vacío</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">
                        ${item.price.toLocaleString('es-CL')}
                      </p>
                    </div>

                    <div className="cart-item-actions">
                      <div className="quantity-controls">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >−</button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                        >+</button>
                      </div>

                      <button className="remove-btn" onClick={() => onRemoveFromCart(item.id)}>
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <strong>${subtotal.toLocaleString('es-CL')}</strong>
                </div>

                <div className="summary-row">
                  <span>
                    Mejor descuento ({bestPct}%{bestPct === duocPct ? ' DUOC' : ` Nivel ${level.name}`})
                  </span>
                  <strong>- ${bestDiscount.toLocaleString('es-CL')}</strong>
                </div>

                <div className="summary-row redeem-row">
                  <div className="redeem-control">
                    <label>Canjear puntos</label>
                    <div className="redeem-line">
                      <input
                        type="number"
                        min={0}
                        step={100}
                        max={maxRedeem}
                        value={redeemPoints}
                        onChange={(e) => {
                          const v = Math.max(0, Math.min(Number(e.target.value || 0), maxRedeem));
                          setRedeemPoints(Math.floor(v / 100) * 100);
                        }}
                      />
                      <span className="hint">Disponible: {userPoints} | Máx: {maxRedeem}</span>
                    </div>
                  </div>
                  <strong>- ${redeemCLP.toLocaleString('es-CL')}</strong>
                </div>

                <div className="summary-row total">
                  <span>Total:</span>
                  <strong>${total.toLocaleString('es-CL')}</strong>
                </div>

                <button
                  className="checkout-btn"
                  onClick={() => onCheckout?.({
                    subtotal,
                    bestPct,
                    bestDiscount,
                    redeemPoints,
                    redeemCLP,
                    total
                  })}
                  disabled={cartItems.length === 0}
                >
                  Proceder al Pago
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
