import Image from 'next/image'
import type { Author } from 'app/blog/author'

function ArrowIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.07102 11.3494L0.963068 10.2415L9.2017 1.98864H2.83807L2.85227 0.454545H11.8438V9.46023H10.2955L10.3097 3.09659L2.07102 11.3494Z"
        fill="currentColor"
      />
    </svg>
  )
}

type AuthorProfileProps = {
  author: Author
}

export default function AuthorProfile({ author }: AuthorProfileProps) {
  return (
    <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
      <div className="flex items-start gap-4">
        <Image
          src={author.avatar}
          alt={author.name}
          width={64}
          height={64}
          className="rounded-full"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-neutral-800 dark:text-neutral-200">
            {author.name}
          </h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            {author.bio}
          </p>
          {author.social && (
            <ul className="mt-3 flex gap-4 text-sm">
              {author.social.github && (
                <li>
                  <a
                    className="flex items-center gap-1 transition-all hover:text-neutral-800 dark:hover:text-neutral-100 text-neutral-600 dark:text-neutral-400"
                    rel="noopener noreferrer"
                    target="_blank"
                    href={author.social.github}
                  >
                    <ArrowIcon />
                    <span>github</span>
                  </a>
                </li>
              )}
              {author.social.twitter && (
                <li>
                  <a
                    className="flex items-center gap-1 transition-all hover:text-neutral-800 dark:hover:text-neutral-100 text-neutral-600 dark:text-neutral-400"
                    rel="noopener noreferrer"
                    target="_blank"
                    href={author.social.twitter}
                  >
                    <ArrowIcon />
                    <span>twitter</span>
                  </a>
                </li>
              )}
              {author.social.linkedin && (
                <li>
                  <a
                    className="flex items-center gap-1 transition-all hover:text-neutral-800 dark:hover:text-neutral-100 text-neutral-600 dark:text-neutral-400"
                    rel="noopener noreferrer"
                    target="_blank"
                    href={author.social.linkedin}
                  >
                    <ArrowIcon />
                    <span>linkedin</span>
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
