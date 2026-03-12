export async function POST(req: Request) {

  const { plasticWeight, organicWeight } = await req.json();

  const total = plasticWeight + organicWeight;

  const greenPoints = total * 10;

  const co2Saved = plasticWeight * 2.5;

  return Response.json({
    plasticWeight,
    organicWeight,
    total,
    greenPoints,
    co2Saved
  });
}