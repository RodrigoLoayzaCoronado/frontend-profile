'use client';

export default function Error({ error }: { error: Error }) {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <p className="text-red-500">Error: {error.message}</p>
    </main>
  );
}