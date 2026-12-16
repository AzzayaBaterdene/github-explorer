import { useEffect, useRef, type FormEvent } from "react";

import { useNavigate } from "react-router";
import { TextField } from "./TextField";
import { fieldClass } from "../lib/styles";

export function SearchForm() {
  const navigate = useNavigate();
  // A unique id per instance, so two forms can never share one (concept 13)

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return; // only a plain "/"
      // the user is typing somewhere
      const typing =
        e.target instanceof HTMLElement && // 3 narrow EventTarget → element
        (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName) ||
          e.target.isContentEditable);
      // then "/" is just a character
      if (typing) return;
      e.preventDefault(); //  only now: don't type the "/"
      searchRef.current?.focus(); //  jump into search
    }

    document.addEventListener("keydown", handleKeyDown); // start
    return () => document.removeEventListener("keydown", handleKeyDown); // stop: same function
  }, []); //once per mount

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const login = String(data.get("login") ?? "")
      .trim()
      .toLowerCase();
    if (login) navigate(`/users/${encodeURIComponent(login)}`);
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex grow basis-64 gap-2"
    >
      {/* <label htmlFor={inputId} className="sr-only">
        GitHub username
      </label>
      <input
        id={inputId}
        type="search"
        name="login"
        placeholder="e.g. octocat"
        autoComplete="off"
        className={`${fieldClass} min-w-0 flex-1`}
      /> */}
      <TextField
        name="login"
        ref={searchRef}
        label="GitHub username"
        type="search"
        placeholder="e.g. octocat"
        autoComplete="off"
        className={`${fieldClass} min-w-0 flex-1`}
        hideLabel
      />
      <button
        type="submit"
        className="rounded-md bg-accent px-4 py-2 font-medium text-white hover:bg-accent-hover"
      >
        Search
      </button>
    </form>
  );
}
