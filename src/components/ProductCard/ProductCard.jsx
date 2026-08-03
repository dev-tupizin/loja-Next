import Image from "next/image";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
    console.log("URL da imagem:", product?.image);

  return (
      <div className={styles.card}>
        <Image
            src={product.image}
            alt={product.title}
            width={300}
            height={200}
            className={styles.image}
        />

            <h2>{product.title}</h2>
            <h3>{product.price}</h3>
            <p>{product.description}</p>

            <div className={styles.rating}>
                ⭐{product.rating.count} ({product.rating.reviews} avaliações)
            </div>        
        </div>
  )
}