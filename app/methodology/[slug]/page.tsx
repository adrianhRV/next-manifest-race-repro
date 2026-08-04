type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [{ slug: "review-methodology" }];
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <h1>methodology / {slug}</h1>;
}
