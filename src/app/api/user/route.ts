import { NextRequest, NextResponse } from "next/server";

export const GET = (req: NextRequest) => {
  try {
    const token = req.cookies.get("user_token")?.value;
    if (!token) {
      return NextResponse.json(
        {
          message: "User Token not found !",
          success: false,
          isUser: false,
        },
        {
          status: 200,
        },
      );
    }
    return NextResponse.json(
      {
        message: "User Token found !",
        success: true,
        isUser: true,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error in checking user authentication: ", error);
    return NextResponse.json(
      {
        message: "Internal Server Error",
        success: false,
      },
      { status: 500 },
    );
  }
};
