import { useLanguagesQuery } from "../features/users/queries"; // wherever useRepoQuery lives
import { languagePercentages } from "../lib/format";
import { errorMessage } from "../lib/error-message";
import { LanguageBar, COLOURS } from "./LanguageBar"; // add `export` to COLOURS in LanguageBar.tsx

export function LanguagesSection({ fullName }: { fullName: string }) {
  const state = useLanguagesQuery(fullName);

  switch (state.status) {
    case "pending":
      return (
        <p role="status" className="text-sm text-muted">
          Loading languages…
        </p>
      );

    case "error":
      return (
        <p role="alert" className="text-sm text-danger">
          {errorMessage(state.error, { kind: "repository", name: fullName })}
        </p>
      );

    case "success": {
      const shares = languagePercentages(state.data).filter(
        (s) => s.percent > 0,
      );

      if (shares.length === 0)
        return <p className="text-sm text-muted">No language data</p>;

      return (
        <figure className="flex flex-col gap-2">
          <LanguageBar shares={shares} />
          <figcaption className="sr-only">
            Languages used in this repository
          </figcaption>
          <ul
            aria-label="Languages"
            className="flex flex-wrap gap-x-4 gap-y-1 text-sm"
          >
            {shares.map((s, i) => (
              <li key={s.language} className="inline-flex items-center gap-1">
                <span
                  aria-hidden="true"
                  className="inline-block size-2.5 rounded-full"
                  style={{ background: COLOURS[i % COLOURS.length] }}
                />
                {s.language} {s.percent}%
              </li>
            ))}
          </ul>
        </figure>
      );
    }

    default: {
      const unhandled: never = state;
      return unhandled;
    }
  }
}
