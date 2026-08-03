"use client";
import { useState, useEffect } from 'react';
import styles from './page.module.css';

import Header from '../components/Header/Header';
import ProductCard from '../components/ProductCard/ProductCard';

import { productsData } from '../data/products';

export default function Home() {
    const [products, setProducts] = useState([]);
    const [totalProducts, setTotalProducts] = useState(0);

    useEffect(() => {
        setProducts(productsData);
    }, []);

    useEffect(() => {
        setTotalProducts(products.length);
    }, [products]);

    return (
        <>
            <Header
                title="Apple Store"
                subtitle="Conheça nossos produtos."
                totalProducts={products.length}
            />
            <main className={styles.products}>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </main>
        </>
    );
}