export default function ProductImage({ product }) {
  if (product.image) {
    return <img className="product-image" src={product.image} alt={product.name} />
  }
  return <div className="product-image placeholder">{product.name.charAt(0)}</div>
}
