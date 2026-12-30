import { dictionaries, type Language } from "../i18n";
import { requireElement } from "./dom";

export type CopyText = (text: string, message: "agentCopied" | "promptCopied" | "linkCopied", lang?: string) => Promise<void>;

export function bindClipboard(getLanguage: () => Language): CopyText {
  const toast = requireElement(document, "#toast");
  const dialog = requireElement<HTMLDialogElement>(document, "#manual-copy");
  const field = requireElement<HTMLTextAreaElement>(dialog, "textarea");
  let timeout: ReturnType<typeof setTimeout> | undefined;

  return async (text, message, lang = getLanguage()) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      toast.classList.remove("visible");
      field.lang = lang;
      field.value = text;
      dialog.showModal();
      field.select();
      field.scrollTop = 0;
      return;
    }

    clearTimeout(timeout);
    toast.textContent = dictionaries[getLanguage()][message];
    toast.classList.add("visible");
    timeout = setTimeout(() => toast.classList.remove("visible"), 2200);
  };
}
