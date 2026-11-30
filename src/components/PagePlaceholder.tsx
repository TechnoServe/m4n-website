// Temporary page body until the views are built in workplan row 35.

export function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-site px-6 py-24">
      <h1 className="text-[clamp(36px,5vw,64px)] leading-none font-bold tracking-[-2px] text-black">
        {title}
      </h1>
    </section>
  );
}
