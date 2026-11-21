import { NextRequest, NextResponse } from "next/server";

export const GET = (req: NextRequest) => {
  try {
    const token = req.cookies.get("admin_token")?.value;
    if (!token) {
      return NextResponse.json(
        {
          message: "Admin Token not found !",
          success: false,
          isAdmin: false,
        },
        {
          status: 200,
        },
      );
    }
    return NextResponse.json(
      {
        message: "Admin Token found !",
        success: true,
        isAdmin: true,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error in checking admin authentication: ", error);
    return NextResponse.json(
      {
        message: "Internal Server Error",
        success: false,
      },
      { status: 500 },
    );
  }
};
