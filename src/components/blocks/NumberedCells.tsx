type Item = { title: string; text: string };

type Props = {
  items: Item[];
  dark?: boolean; // white text on brown, orange titles
};

const cols: Record<number, string> = {
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

// Row of numbered cells (01, 02 …) separated by thin rules.
// Used for Membership benefits and About roles.
export function NumberedCells({ items, dark = false }: Props) {
  const rule = dark ? "border-brown-400" : "border-line";
  return (
    <ol className={`grid border-t ${rule} ${cols[items.length] ?? "md:grid-cols-3"}`}>
      {items.map((item, i) => (
        <li
          key={item.title}
          className={`flex min-w-0 flex-col border-b ${rule} pt-7 pb-8 lg:px-7 lg:first:pl-0 lg:last:pr-0 lg:[&:not(:last-child)]:border-r`}
        >
          <div className={`mb-9 text-[15px] font-semibold ${dark ? "text-stone" : "text-brown-500"}`}>
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3
            className={`mb-2 text-[21px] font-bold tracking-[-.3px] ${dark ? "text-orange" : "text-black"}`}
          >
            {item.title}
          </h3>
          <p className={`text-[15px] leading-[1.55] ${dark ? "text-sand" : ""}`}>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
