import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.OPENWEATHER_API_KEY;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const cityName = searchParams.get("cityName");

  if (!cityName?.trim()) {
    return NextResponse.json(
      { error: "都市名が入力されていません。" },
      { status: 400 }
    );
  }
  if (!API_KEY) {
    return NextResponse.json(
      { error: "APIキーが設定されていません。" },
      { status: 500 }
    );
  }
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}`
  );

  if (!res.ok) {
    if (res.status == 404) {
      return NextResponse.json(
        { error: "都市が見つかりませんでした。" },
        { status: 404 }
      );
    } else if (res.status == 401) {
      return NextResponse.json(
        { error: "APIキーが正しくありません。" },
        { status: 401 }
      );
    } else {
      return NextResponse.json(
        { error: "エラーが発生しました。" },
        { status: res.status }
      );
    }
  }

  const data = await res.json();
  return NextResponse.json(data);
}
