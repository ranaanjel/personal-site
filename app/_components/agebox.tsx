import Link from "next/link";

export function UpdateDate({
  date,
  text,
  link,
}: {
  date: string;
  text: string;
  link?: string;
}) {
  return (
    <div className="flex items-center space-x-4 my-4">
      <div className="text-sm text-gray-900/50 dark:text-zinc-300/50 min-w-12 md:w-auto">
        {date}
      </div>
      <div className="text-md text-gray-900 dark:text-zinc-300">
        {text}
        {link ? (
          <>
            {" "}
            <Link
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`visit ${link}`}
              className="underline underline-offset-2 hover:text-gray-900/50 dark:hover:text-zinc-300/50"
            >
              ↗
            </Link>
          </>
        ) : null}
      </div>
    </div>
  );
}
