import dbConnect from "@/lib/mongoose";
import CarouselImage from "@/models/CarouselImage";


export async function DELETE(req) {
    try {
        const body = await req.json();
        const { public_id } = body;

        if (!public_id) {
            return new Response(JSON.stringify({ error: 'Missing public_id' }), { status: 400 });
        }

        await dbConnect();

        const image = await CarouselImage.findOneAndDelete({ public_id });
        if (!image) {
            return new Response(JSON.stringify({ error: 'Image not found' }), { status: 404 });
        }

        return new Response(JSON.stringify({ message: 'Image deleted successfully' }), { status: 200 });
    } catch (error) {
        console.error('Error deleting image:', error);
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }
}