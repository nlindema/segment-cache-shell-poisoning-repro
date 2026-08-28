import Link from 'next/link';

const SLUGS = ['alpha', 'bravo', 'charlie', 'delta'];

export const metadata = { title: 'Listing' };

export default function Home() {
  return (
    <main>
      <h1>Listing</h1>
      <ul>
        {SLUGS.map((s) => (
          <li key={s}>
            <Link href={`/item/${s}`}>{s}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
