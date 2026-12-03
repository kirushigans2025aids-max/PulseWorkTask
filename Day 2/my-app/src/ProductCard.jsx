function ProductCard({ name, age, image, stockstatus }) {
    return (
        <>
            <div className="div">HI</div>
            <div className="hi">
                This is from product card component
            </div>
            <h2>{name}</h2>
            <h2>{age}</h2>
            <img src={image} alt={`${name} product`} />
            <h2>{stockstatus}</h2>
        </>
    )
}
export default ProductCard