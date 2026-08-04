type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [{ slug: "terms-of-use" }];
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <h1>legal / {slug}</h1>;
}
