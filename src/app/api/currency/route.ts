import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const GET = async () => {
  const currCurrency = (await cookies()).get("currency")?.value;
  return NextResponse.json({ currCurrency }, { status: 200 });
};
