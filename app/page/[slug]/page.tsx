type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [{ slug: "health-check" }];
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <h1>page / {slug}</h1>;
}
