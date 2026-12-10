import { fieldName, isRequired, type FieldGroup, type FormField } from "@/lib/forms";

export const inputClass =
  "min-h-[52px] w-full scroll-mt-24 rounded-control border-2 border-stone bg-white px-4 text-base text-brown focus:border-brown focus-visible:outline-none";

const labelClass = "mb-2 block text-[15px] font-semibold text-brown";
const choiceClass =
  "inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-control border-2 border-stone bg-white px-4 text-[15px] hover:border-brown has-focus-visible:border-brown";
const tickClass = "m-0 size-[18px] accent-brown";

function Field({ field, prefix }: { field: FormField; prefix: string }) {
  const id = fieldName(prefix, field);
  const required = isRequired(field);
  const wrap = field.wide ? "col-span-full" : "";

  if (field.kind === "checks" || field.kind === "radio") {
    const type = field.kind === "checks" ? "checkbox" : "radio";
    return (
      <fieldset id={id} className={`m-0 min-w-0 scroll-mt-24 border-0 p-0 ${wrap}`}>
        <legend className={labelClass}>{field.label}</legend>
        <div className="flex flex-wrap gap-2.5">
          {field.options?.map((o) => (
            <label key={o} className={choiceClass}>
              <input type={type} name={id} value={o} required={type === "radio" && required} className={tickClass} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <div className={wrap}>
      <label htmlFor={id} className={labelClass}>
        {field.label}
      </label>
      {field.kind === "select" ? (
        <select id={id} name={id} required={required} defaultValue="" className={inputClass}>
          <option value="" disabled>
            Choose one
          </option>
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : field.kind === "textarea" ? (
        <textarea id={id} name={id} rows={4} required={required} className={`${inputClass} resize-y py-3.5`} />
      ) : (
        <input
          id={id}
          name={id}
          type={field.kind}
          autoComplete={field.autoComplete}
          required={required}
          className={inputClass}
        />
      )}
    </div>
  );
}

// Fields laid out in a responsive grid (two or three per row on wide screens).
export function FieldGrid({ fields, prefix }: { fields: FormField[]; prefix: string }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-7 gap-y-[22px]">
      {fields.map((f) => (
        <Field key={f.id} field={f} prefix={prefix} />
      ))}
    </div>
  );
}

// A numbered group of fields: "01 Your mill".
export function FieldGroupSet({ group, n, prefix }: { group: FieldGroup; n: number; prefix: string }) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-6 w-full p-0">
        <span className="flex items-baseline gap-3.5 border-b border-line pb-3">
          <span className="text-[15px] font-semibold text-brown-500">{String(n).padStart(2, "0")}</span>
          <span className="text-2xl font-bold tracking-[-.5px] text-black">{group.title}</span>
        </span>
      </legend>
      <FieldGrid fields={group.fields} prefix={prefix} />
    </fieldset>
  );
}

// Row under a form: submit button and a short note.
export function FormFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-line pt-7">{children}</div>
  );
}
