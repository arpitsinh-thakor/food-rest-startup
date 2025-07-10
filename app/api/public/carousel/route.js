import dbConnect from "@/lib/mongoose";
import CarouselImage from "@/models/CarouselImage";


export async function GET() {
    try{
        await dbConnect();

        const CarsouselImages = await CarouselImage.find({}).sort({ createdAt: -1 });
        return new Response(JSON.stringify({ images: CarsouselImages }), { status: 200 });
    }
    catch (error) {
        console.error('Error fetching carousel images:', error);
        return new Response(JSON.stringify({ error: 'Failed to fetch carousel images' }), { status: 500 });
    }
}