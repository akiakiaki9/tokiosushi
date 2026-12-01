'use client';
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { useCart } from '@/app/context/CartContext';

export default function MenuItem({ item, onOpen }) {
    const { addToCart } = useCart();
    const [selectedVariantId, setSelectedVariantId] = useState(item.variants?.[0]?.id ?? null);
    const selectedVariant = item.variants?.find((variant) => variant.id === selectedVariantId);
    const image = selectedVariant?.image || item.image;
    const minVariantPrice = item.variants?.length
        ? Math.min(...item.variants.map((variant) => variant.price))
        : null;

    const handleAdd = (e) => {
        e.stopPropagation();
        if (item.variants?.length) {
            onOpen();
            return;
        }
        addToCart(item);
    };

    return (
        <article className="menu__card" onClick={onOpen}>
            <div className="menu__card-img">
                <img
                    src={image || '/images/placeholder.png'}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = '/images/placeholder.png'; }}
                />
                <div className="menu__card-overlay" />
                {item.variants?.length > 0 && (
                    <span className="menu__card-variants-badge">
                        {item.variants.length} варианта
                    </span>
                )}
                {item.variantTitle && (
                    <div className="menu__card-variant-list" role="group" aria-label="Выберите вариант">
                        {item.variants.map((variant) => (
                            <button
                                key={variant.id}
                                type="button"
                                className={`menu__card-variant ${
                                    selectedVariantId === variant.id ? 'menu__card-variant--selected' : ''
                                }`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedVariantId(variant.id);
                                }}
                                aria-pressed={selectedVariantId === variant.id}
                            >
                                {variant.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="menu__card-body">
                <h3 className="menu__card-title">{item.name}</h3>
                <p className="menu__card-desc">{item.description}</p>
                <div className="menu__card-footer">
                    <span className="menu__card-price">
                        {minVariantPrice !== null ? (
                            <>от {minVariantPrice.toLocaleString()} <small>сум</small></>
                        ) : item.price > 0 ? (
                            <>{item.price.toLocaleString()} <small>сум</small></>
                        ) : (
                            <small>Уточняйте цену</small>
                        )}
                    </span>
                    <button
                        className="menu__card-add"
                        onClick={handleAdd}
                        aria-label={item.variants?.length
                            ? `Выбрать вариант ${item.name}`
                            : `Добавить ${item.name} в корзину`}
                    >
                        <FaPlus size={13} />
                    </button>
                </div>
            </div>
        </article>
    );
}