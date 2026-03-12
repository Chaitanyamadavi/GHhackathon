import QRCode from "qrcode";

export async function POST(req: Request) {
  const { houseId } = await req.json();

  const data = JSON.stringify({
    houseId,
    timestamp: Date.now()
  });

  const qr = await QRCode.toDataURL(data);

  return Response.json({
    qr
  });
}