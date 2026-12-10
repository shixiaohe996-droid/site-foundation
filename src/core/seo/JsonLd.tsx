/** Renders one or more schema.org objects. Null entries are skipped. */
export function JsonLd({ data }: { data: (Record<string, unknown> | null)[] }) {
  return (
    <>
      {data
        .filter((item): item is Record<string, unknown> => item !== null)
        .map((item, index) => (
          <script
            key={index}
            type="application/ld+json"
            // JSON.stringify output with "<" escaped cannot break out of the script tag.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
          />
        ))}
    </>
  )
}
