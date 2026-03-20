import { ProductDescription } from "@/components/product-description"
import { stripe } from "@/lib/stripe"

export default async function ProductDetails({ params }: { params: { id: string } }) {

    console.log(params)

    const { id } = await params;

    const product = await stripe.products.retrieve(id, {
        expand: ["default_price"]
    })

    const safeProduct = JSON.parse(JSON.stringify(product));

    return (
        <ProductDescription product={safeProduct} />

    )
}