import CoinClient from "../CoinClient";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <CoinClient id={id} />;
}