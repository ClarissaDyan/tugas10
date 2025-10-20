import { notFound } from "next/navigation";

type Props = { params: { slug: string } };

export default async function PostPage({ params }: Props) {
  const { slug } = params;
  const post = { title: `Post ${slug}`, content: "Konten contoh" };
  if (!post) return notFound();

  return (
    <main className="container py-12">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-4">{post.content}</p>
    </main>
  );
}


export async function generateStaticParams() {
  return [
    { slug: "contoh-slug-1" },
    { slug: "contoh-slug-2" }
  ];
}