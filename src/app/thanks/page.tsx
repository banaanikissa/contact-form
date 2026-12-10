import { Suspense } from "react";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default function Thanks({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main>
      <h2>Form successfully submitted</h2>
      <Suspense fallback={<p>Loading...</p>}>
        <ThanksMessage searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ThanksMessage({ searchParams }: { searchParams: SearchParams }) {
  const { name } = await searchParams;
  return <p>Thank you {name}, we will be in touch soon.</p>;
}
