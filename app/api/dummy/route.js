

export async function GET(req){
    return new Response(
        JSON.stringify({message: "Dummy API endpoint is working"}),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        }
    );
}