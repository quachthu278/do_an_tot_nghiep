"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";
import { PortalShell } from "@/components/shell/portal-shell";
import { Icon } from "@/components/ui/icon";
import {
  CURRENT_USER,
  FEED_POST_DETAILS,
  FEED_POSTS,
  type FeedComment,
} from "@/lib/data";
import messages from "@/messages/vi.json";

export function PostDetailPage({ postId }: Readonly<{ postId: string }>) {
  const post = FEED_POSTS.find((item) => item.id === postId);
  const detail = FEED_POST_DETAILS[postId];
  const [saved, setSaved] = useState(post?.saved ?? false);
  const [liked, setLiked] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<readonly FeedComment[]>(
    detail?.comments ?? [],
  );
  const [notice, setNotice] = useState("");

  if (!post || !detail) {
    return null;
  }

  function handleComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = commentText.trim();

    if (!text) {
      return;
    }

    setComments((current) => [
      ...current,
      {
        id: `local-comment-${current.length + 1}`,
        authorName: CURRENT_USER.name,
        avatar: CURRENT_USER.avatar,
        time: messages.postDetail.justNow,
        text,
      },
    ]);
    setCommentText("");
  }

  const bookmarked = saved
    ? messages.postDetail.saved
    : messages.postDetail.save;

  const mobileBookmark = (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={
        saved ? messages.postDetail.unsaveLabel : messages.postDetail.saveLabel
      }
      onClick={() => setSaved((value) => !value)}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-md motion-state-change ${
        saved ? "text-primary" : "text-on-surface-variant"
      }`}
    >
      <Icon name="bookmark" className="h-5 w-5" />
    </button>
  );

  const postContext = (
    <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
      <h2 className="font-headline text-title-lg text-on-surface">
        {messages.postDetail.aiTitle}
      </h2>
      <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
        {messages.postDetail.aiDescription}
      </p>
      <button
        type="button"
        onClick={() => setNotice(messages.postDetail.aiUnavailable)}
        className="mt-gutter-md inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-secondary-container px-gutter-lg py-2.5 font-label text-label-lg text-on-secondary-container motion-state-change hover:opacity-90"
      >
        <Icon name="sparkles" className="h-[18px] w-[18px]" />
        {messages.postDetail.aiAction}
      </button>
      {notice ? (
        <p
          role="status"
          className="mt-gutter-sm rounded-md bg-surface-container px-gutter-sm py-gutter-xs font-body text-label-md text-on-surface-variant"
        >
          {notice}
        </p>
      ) : null}
    </section>
  );

  return (
    <PortalShell
      backLink={{ href: "/portal/feed", label: messages.postDetail.back }}
      pageTitle={messages.postDetail.title}
      context={postContext}
      action={{
        kind: "button",
        label: bookmarked,
        icon: "bookmark",
        variant: "secondary",
        pressed: saved,
        onClick: () => setSaved((value) => !value),
      }}
      mobileHeaderAction={mobileBookmark}
    >
      <div className="hidden flex-col gap-gutter-md lg:flex">
        <article className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div className="flex min-w-0 items-center gap-gutter-sm">
              {post.author.avatar ? (
                <Image
                  src={post.author.avatar}
                  alt=""
                  width={40}
                  height={40}
                  sizes="40px"
                  className="h-10 w-10 shrink-0 rounded-full border border-outline-variant object-cover"
                />
              ) : (
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-label-md text-on-primary">
                  {post.author.initials}
                </span>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <h2 className="truncate font-headline text-title-md text-on-surface">
                    {post.author.name}
                  </h2>
                  {post.author.verified ? (
                    <Icon
                      name="verified"
                      className="h-[15px] w-[15px] shrink-0 text-secondary"
                    />
                  ) : null}
                </div>
                <p className="truncate font-body text-label-md text-on-surface-variant">
                  {detail.meta}
                </p>
              </div>
            </div>
            {post.course ? (
              <span className="rounded-full bg-secondary-container px-gutter-md py-1 font-mono text-mono-sm text-on-secondary-container">
                {post.course}
              </span>
            ) : null}
          </header>

          <h2 className="text-balance font-headline text-headline-lg text-on-surface">
            {detail.title}
          </h2>
          <p className="text-pretty font-body text-body-lg text-on-surface-variant">
            {detail.body}
          </p>

          {detail.attachment ? (
            <div className="flex items-center justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
              <div className="flex min-w-0 items-center gap-gutter-sm">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary">
                  <Icon name="file-text" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-label text-label-lg text-on-surface">
                    {detail.attachment.name}
                  </p>
                  <p className="font-mono text-mono-sm text-on-surface-variant">
                    {detail.attachment.meta}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={messages.postDetail.download}
                className="inline-flex shrink-0 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
              >
                <Icon name="download" className="h-[18px] w-[18px]" />
                <span className="hidden xl:inline">
                  {messages.postDetail.download}
                </span>
              </button>
            </div>
          ) : null}

          <footer className="flex items-center gap-gutter-lg border-t border-outline-variant pt-gutter-sm">
            <button
              type="button"
              aria-pressed={liked}
              aria-label={
                liked
                  ? messages.feed.unlikeLabel
                  : messages.feed.likeLabel
              }
              onClick={() => setLiked((value) => !value)}
              className={`inline-flex items-center gap-1 font-label text-label-md motion-state-change ${
                liked ? "text-primary" : "text-on-surface-variant"
              }`}
            >
              <Icon name="thumb-up" className="h-[18px] w-[18px]" />
              <span className="tabular-nums">
                {detail.likes + (liked ? 1 : 0)}
              </span>
              <span>{messages.postDetail.helpful}</span>
            </button>
            <span className="inline-flex items-center gap-1 font-label text-label-md text-on-surface-variant">
              <Icon name="message-circle" className="h-[18px] w-[18px]" />
              <span className="tabular-nums">{comments.length}</span>
              <span>{messages.postDetail.comment}</span>
            </span>
          </footer>
        </article>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
          <h2 className="font-headline text-headline-md text-on-surface">
            {messages.postDetail.discussionTitle.replace(
              "{count}",
              String(comments.length),
            )}
          </h2>
          <form
            className="mt-gutter-md flex items-center gap-gutter-sm"
            onSubmit={handleComment}
          >
            <label htmlFor="post-comment-desktop" className="sr-only">
              {messages.postDetail.commentPlaceholder}
            </label>
            <input
              id="post-comment-desktop"
              name="comment"
              type="text"
              value={commentText}
              onChange={(event) => setCommentText(event.target.value)}
              placeholder={messages.postDetail.commentPlaceholder}
              className="min-w-0 flex-1 rounded-md border border-outline-variant bg-surface-container-low px-gutter-md py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
            >
              {messages.postDetail.send}
            </button>
          </form>
          <ul className="m-0 mt-gutter-md flex list-none flex-col gap-gutter-md p-0">
            {comments.map((comment) => (
              <li key={comment.id} className="flex items-start gap-gutter-sm">
                <Image
                  src={comment.avatar}
                  alt=""
                  width={36}
                  height={36}
                  sizes="36px"
                  className="h-9 w-9 shrink-0 rounded-full border border-outline-variant object-cover"
                />
                <div className="min-w-0 flex-1 rounded-md bg-surface-container-low px-gutter-md py-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <p className="font-label text-label-lg text-on-surface">
                      {comment.authorName}
                    </p>
                    <p className="shrink-0 font-body text-label-sm text-on-surface-variant">
                      {comment.time}
                    </p>
                  </div>
                  <p className="mt-1 font-body text-body-md text-on-surface">
                    {comment.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex flex-col gap-gutter-md lg:hidden">
        <article className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <header className="flex items-start justify-between gap-gutter-sm">
            <div className="flex min-w-0 items-center gap-gutter-sm">
              {post.author.avatar ? (
                <Image
                  src={post.author.avatar}
                  alt=""
                  width={36}
                  height={36}
                  sizes="36px"
                  className="h-9 w-9 shrink-0 rounded-full border border-outline-variant object-cover"
                />
              ) : (
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-label-md text-on-primary">
                  {post.author.initials}
                </span>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <p className="truncate font-headline text-title-md text-on-surface">
                    {post.author.name}
                  </p>
                  {post.author.verified ? (
                    <Icon
                      name="verified"
                      className="h-[15px] w-[15px] shrink-0 text-secondary"
                    />
                  ) : null}
                </div>
                <p className="truncate font-body text-label-md text-on-surface-variant">
                  {detail.meta}
                </p>
              </div>
            </div>
            {post.course ? (
              <span className="rounded-full bg-secondary-container px-2.5 py-1 font-mono text-mono-sm text-on-secondary-container">
                {post.course}
              </span>
            ) : null}
          </header>

          <h2 className="text-balance font-headline text-headline-md text-on-surface">
            {detail.title}
          </h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            {detail.body}
          </p>

          {detail.attachment ? (
            <div className="flex items-center justify-between gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm">
              <div className="flex min-w-0 items-center gap-gutter-sm">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary">
                  <Icon name="file-text" className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-label text-label-md text-on-surface">
                    {detail.attachment.name}
                  </p>
                  <p className="truncate font-mono text-mono-sm text-on-surface-variant">
                    {detail.attachment.meta}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="shrink-0 rounded-full bg-primary px-gutter-md py-1.5 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container"
              >
                {messages.postDetail.download}
              </button>
            </div>
          ) : null}

          <footer className="flex flex-wrap items-center gap-gutter-md border-t border-outline-variant pt-gutter-sm">
            <button
              type="button"
              aria-pressed={liked}
              aria-label={
                liked ? messages.feed.unlikeLabel : messages.feed.likeLabel
              }
              onClick={() => setLiked((value) => !value)}
              className={`inline-flex items-center gap-1 font-label text-label-md motion-state-change ${
                liked ? "text-primary" : "text-on-surface-variant"
              }`}
            >
              <Icon name="thumb-up" className="h-[18px] w-[18px]" />
              <span className="tabular-nums">
                {detail.likes + (liked ? 1 : 0)}
              </span>
              <span>{messages.postDetail.helpful}</span>
            </button>
            <span className="inline-flex items-center gap-1 font-label text-label-md text-on-surface-variant">
              <Icon name="message-circle" className="h-[18px] w-[18px]" />
              <span className="tabular-nums">{comments.length}</span>
              <span>{messages.postDetail.comment}</span>
            </span>
          </footer>
        </article>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            {messages.postDetail.discussionTitleMobile.replace(
              "{count}",
              String(comments.length),
            )}
          </h2>
          <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
            {comments.map((comment) => (
              <li key={comment.id} className="flex items-start gap-gutter-sm">
                <Image
                  src={comment.avatar}
                  alt=""
                  width={32}
                  height={32}
                  sizes="32px"
                  className="h-8 w-8 shrink-0 rounded-full border border-outline-variant object-cover"
                />
                <div className="min-w-0 flex-1 rounded-md bg-surface-container-low px-3 py-2">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <p className="font-label text-label-md text-on-surface">
                      {comment.authorName}
                    </p>
                    <p className="shrink-0 font-body text-label-sm text-on-surface-variant">
                      {comment.time}
                    </p>
                  </div>
                  <p className="mt-1 font-body text-body-md text-on-surface">
                    {comment.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {postContext}

        <div className="h-14" aria-hidden="true" />

        <form
          className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-gutter-sm border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm lg:hidden"
          onSubmit={handleComment}
        >
          <label htmlFor="post-comment-mobile" className="sr-only">
            {messages.postDetail.commentPlaceholderMobile}
          </label>
          <input
            id="post-comment-mobile"
            name="comment"
            type="text"
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            placeholder={messages.postDetail.commentPlaceholderMobile}
            className="min-w-0 flex-1 rounded-md border border-outline-variant bg-surface-container-low px-gutter-md py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-primary px-gutter-md py-2 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container"
          >
            {messages.postDetail.send}
          </button>
        </form>
      </div>
    </PortalShell>
  );
}
