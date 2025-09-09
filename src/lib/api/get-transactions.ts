import { headers } from 'next/headers';

export async function getTransactions() {
  const headersList = await headers();
  const host = headersList.get('host');
  const protocol = headersList.get('x-forwarded-proto') || 'http';
  const baseUrl = `${protocol}://${host}`;
  return fetch(`${baseUrl}/api/transactions`, { cache: 'no-store' }).then(
    (res) => res.json(),
  );
}
