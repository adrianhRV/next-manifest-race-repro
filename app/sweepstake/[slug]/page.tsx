type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [{ slug: "contest-rules" }];
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <h1>sweepstake / {slug}</h1>;
}
