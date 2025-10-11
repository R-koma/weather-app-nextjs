# 天気予報アプリケーション

Next.js と OpenWeather API を使用した、シンプルな天気予報アプリケーションです。

## 機能

都市名による天気検索
現在の気温表示
天気状態の表示

## 技術スタック

Next.js 14
TypeScript
Tailwind CSS
OpenWeather API

## セットアップ

### 必要条件

Node.js (v18.0.0 以上)
OpenWeather API キー

## インストール

1. リポジトリのクローン

```
git clone <repository-url>
cd weather-app-nextjs
```

2. 依存関係のインストール

```
npm install
```

3. 環境変数の設定 .env.local ファイルをプロジェクトのルートに作成し、以下の内容を追加：

```
OPENWEATHER_API_KEY=your_api_key_here
```

4. 開発サーバーの起動

```
npm run dev
```

アプリケーションは http://localhost:3000 で実行されます。

## 使用方法

検索ボックスに都市名を入力
検索ボタンをクリック
該当する都市の天気情報が表示されます
