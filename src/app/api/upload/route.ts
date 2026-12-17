import { PutObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import { assertRateLimit, clientIp } from "@/lib/rate-limit";
import { buildReceiptKey } from "@/lib/receipt";
import { s3, storageBucket } from "@/services/s3";
import { detectSlipType, validateSlip } from "@/validations/registration";

export async function POST(request: Request) {
  try {
    const ip = await clientIp();
    await assertRateLimit("upload", ip);

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Upload your payment slip." },
        { status: 400 },
      );
    }

    const invalid = validateSlip(file);
    if (invalid) {
      return NextResponse.json({ error: invalid }, { status: 400 });
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const detected = detectSlipType(bytes);
    if (!detected) {
      return NextResponse.json(
        { error: "Slip must be a JPG, PNG, WebP or PDF file." },
        { status: 400 },
      );
    }

    const id = crypto.randomUUID();
    const key = buildReceiptKey(id, {
      name: file.name,
      size: file.size,
      type: detected,
    });
    await s3.send(
      new PutObjectCommand({
        Bucket: storageBucket(),
        Key: key,
        Body: bytes,
        ContentType: detected,
      }),
    );

    return NextResponse.json({ key });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Upload failed. Please try again.";
    const status = /too many/i.test(message) ? 429 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
