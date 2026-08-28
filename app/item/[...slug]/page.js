async function getItem(slug) {
  'use cache';
  // Stands in for a data-backed read (CMS, commerce API, ...).
  await new Promise((r) => setTimeout(r, 50));
  return { title: `Item ${slug}`, body: `This is the page for item "${slug}".` };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await getItem(slug.join('/'));
  return { title: item.title, description: item.body };
}

export default async function ItemPage({ params }) {
  const { slug } = await params;
  const item = await getItem(slug.join('/'));
  return (
    <main>
      <h1>{item.title}</h1>
      <p>{item.body}</p>
    </main>
  );
}
