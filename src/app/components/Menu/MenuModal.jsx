'use client';
import { useEffect, useState } from 'react';
import { FaTimes, FaPlus, FaMinus } from 'react-icons/fa';
import { useCart } from '@/app/context/CartContext';

export default function MenuModal({ item, onClose }) {
    const { addToCart } = useCart();
    const [qty, setQty] = useState(1);
    const [selectedVariantId, setSelectedVariantId] = useState(null);
    const variants = item.variants || [];
    const selectedVariant = variants.find((variant) => variant.id === selectedVariantId);
    const unitPrice = selectedVariant?.price ?? item.price;
    const image = selectedVariant?.image || item.image;

    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = prev; };
    }, []);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    const handleAdd = () => {
        if (variants.length && !selectedVariant) return;

        const cartItem = selectedVariant
            ? {
                ...item,
                price: selectedVariant.price,
                variantId: selectedVariant.id,
                variantLabel: selectedVariant.label,
                image: selectedVariant.image || item.image,
            }
            : item;

        for (let i = 0; i < qty; i++) addToCart(cartItem);
        onClose();
    };

    return (
        <div className="modal" onClick={onClose}>
            <div className="modal__content" onClick={(e) => e.stopPropagation()}>
                <button className="modal__close" onClick={onClose} aria-label="Закрыть">
                    <FaTimes size={18} />
                </button>

                <img
                    src={image || '/images/placeholder.png'}
                    alt={item.name}
                    className="modal__img"
                    onError={(e) => { e.currentTarget.src = '/images/placeholder.png'; }}
                />

                <div className="modal__body">
                    <h2 className="modal__title">{item.name}</h2>
                    <p className="modal__desc">{item.description}</p>

                    {variants.length > 0 && (
                        <div
                            className="modal__variants"
                            role="group"
                            aria-label={item.variantTitle || 'Выберите размер или порцию'}
                        >
                            <span className="modal__variants-title">{item.variantTitle || 'Размер / порция'}</span>
                            <div className="modal__variants-list">
                                {variants.map((variant) => (
                                    <button
                                        key={variant.id}
                                        type="button"
                                        className={`modal__variant ${
                                            selectedVariantId === variant.id ? 'modal__variant--selected' : ''
                                        }`}
                                        onClick={() => setSelectedVariantId(variant.id)}
                                        aria-pressed={selectedVariantId === variant.id}
                                    >
                                        <span>{variant.label}</span>
                                        <strong>{variant.price.toLocaleString()} сум</strong>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="modal__qty">
                        <button onClick={() => setQty((q) => Math.max(1, q - 1))}>
                            <FaMinus size={11} />
                        </button>
                        <span>{qty}</span>
                        <button onClick={() => setQty((q) => q + 1)}>
                            <FaPlus size={11} />
                        </button>
                    </div>

                    <div className="modal__footer">
                        <span className="modal__price">
                            {variants.length > 0 && !selectedVariant ? (
                                <small>Выберите вариант</small>
                            ) : unitPrice > 0 ? (
                                <>{(unitPrice * qty).toLocaleString()} <small>сум</small></>
                            ) : (
                                <small>Уточняйте цену</small>
                            )}
                        </span>
                        <button
                            className="btn-primary"
                            onClick={handleAdd}
                            disabled={variants.length > 0 && !selectedVariant}
                        >
                            <FaPlus size={12} /> В корзину
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}