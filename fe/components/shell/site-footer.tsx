import messages from "@/messages/vi.json";

export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-gutter-xs px-gutter-md py-gutter-md font-label text-label-md text-on-surface-variant sm:flex-row sm:items-center sm:justify-between sm:px-gutter-xl">
        <p className="font-semibold">{messages.footer.description}</p>
        <p>{messages.footer.version}</p>
      </div>
    </footer>
  );
}
