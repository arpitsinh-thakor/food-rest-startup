import CarouselImage from "@/models/CarouselImage";
import axios from "axios";


export async function POST(req) {
    try {
        const body = await req.json();
        const { public_id, url } = body;

        if (!public_id || !url) {
            return new Response(JSON.stringify({ error: 'Missing public_id or url' }), { status: 400 });
        }

        const img = new CarouselImage({
            public_id,
            url,
        });
        await img.save();

    
        return new Response(JSON.stringify({ message: 'Image uploaded successfully', image: img }), { status: 200 });
    } catch (error) {
        console.error('Error uploading image:', error);
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }
}   