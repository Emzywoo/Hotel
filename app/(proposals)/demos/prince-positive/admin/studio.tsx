"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, FileText, LayoutDashboard, LogOut, Plus, Radio } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { formatEventDate, money, occasions, prince } from "../artist";
import { cleanLink, updateStudio, useStudio, type OrderStatus, type Post } from "../studio-store";
import styles from "../site.module.css";

const statusOptions: OrderStatus[] = ["New", "Reviewed", "Closed"];
const postTypes: Post["type"][] = ["Update", "Show announcement", "Behind the scenes"];
type Draft = Pick<Post, "title" | "body" | "type" | "url" | "cover">;
const blank: Draft = { title: "", body: "", type: "Update", url: "", cover: "" };
const sessionKey = "prince-positive-studio-session";

export function ArtistStudio() {
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState<"posts" | "orders">("posts");
  const [draft, setDraft] = useState<Draft>(blank);
  const [editId, setEditId] = useState<string>();
  const [compose, setCompose] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loadingCover, setLoadingCover] = useState(false);
  const { posts, orders } = useStudio();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try { setUnlocked(sessionStorage.getItem(sessionKey) === "open"); }
      catch { /* Storage is optional for signing in to the preview. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function enter(open: boolean) {
    try { sessionStorage.setItem(sessionKey, open ? "open" : ""); }
    catch { /* The current walkthrough can continue in memory. */ }
    setUnlocked(open);
  }

  function openEditor(post?: Post) {
    setTab("posts");
    setEditId(post?.id);
    setDraft(post ? { title: post.title, body: post.body, type: post.type, url: post.url, cover: post.cover } : blank);
    setMessage("");
    setError("");
    setCompose(true);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const publish = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "publish";
    const title = draft.title.trim();
    const body = draft.body.trim();
    const url = cleanLink(draft.url.trim());
    if (!title || !body || (draft.url.trim() && !url)) {
      setError("Add a title and post text. Optional links must begin with https://.");
      return;
    }
    const post: Post = { ...draft, title, body, url, id: editId ?? crypto.randomUUID(), published: publish, updatedAt: new Date().toISOString() };
    try {
      updateStudio(data => ({ ...data, posts: [post, ...data.posts.filter(existing => existing.id !== post.id)] }));
    } catch {
      setError("This browser’s storage is full. Remove the cover photo and try again.");
      return;
    }
    setCompose(false);
    setMessage(publish ? "Published to Artist updates." : "Draft saved.");
    setError("");
  }

  async function loadCover(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024) {
      setError("Choose a JPG, PNG, or WebP image up to 8 MB.");
      return;
    }
    setError("");
    setLoadingCover(true);
    try {
      const image = await createImageBitmap(file);
      try {
        const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Image unavailable");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        setDraft(current => ({ ...current, cover: canvas.toDataURL("image/webp", .78) }));
      } finally {
        image.close();
      }
    } catch {
      setError("That image couldn’t be opened. Try a different file.");
    } finally {
      setLoadingCover(false);
    }
  }

  function unpublish(post: Post) {
    updateStudio(data => ({ ...data, posts: data.posts.map(item => item.id === post.id ? { ...item, published: false } : item) }));
    setMessage("Moved to drafts.");
  }

  if (!unlocked) return <section className={styles.studio}><div className={styles.wrap}>
    <div className={styles.studioEntry}>
      <span className={styles.successMark}><LayoutDashboard size={25} /></span>
      <p className={styles.kicker}>Prince Positive</p>
      <h1>Artist Studio</h1>
      <p>Publish artist updates, prepare drafts and review booking orders.</p>
      <button className={styles.button} type="button" onClick={() => enter(true)}>Open demo studio <ArrowRight size={18} /></button>
      <p className={styles.note}>Preview access. Posts and sample orders are saved in this browser.</p>
    </div>
  </div></section>;

  return <section className={styles.studio}><div className={styles.wrap}>
    <header className={styles.studioTop}>
      <div><p className={styles.kicker}>Prince Positive</p><h1>Artist Studio</h1></div>
      <div className={styles.actions}><Link className={styles.textLink} href={prince.path + "#updates"}>View public page <ArrowUpRight size={17} /></Link><button className={styles.textLink} type="button" onClick={() => enter(false)}><LogOut size={17} /> Exit studio</button></div>
    </header>
    <p className={styles.notice}>Demo workspace · Changes are visible in this browser.</p>
    <div className={styles.stats}>
      <div><Radio size={20} /><span>Published posts</span><strong>{posts.filter(post => post.published).length}</strong></div>
      <div><FileText size={20} /><span>Drafts</span><strong>{posts.filter(post => !post.published).length}</strong></div>
      <div><CalendarDays size={20} /><span>New orders</span><strong>{orders.filter(order => order.status === "New").length}</strong></div>
    </div>
    <div className={styles.studioNav}>
      <nav aria-label="Artist Studio sections">
        <button type="button" aria-current={tab === "posts" ? "page" : undefined} onClick={() => setTab("posts")}>Posts</button>
        <button type="button" aria-current={tab === "orders" ? "page" : undefined} onClick={() => setTab("orders")}>Booking orders</button>
      </nav>
      <button className={styles.button} type="button" onClick={() => openEditor()}><Plus size={17} /> New post</button>
    </div>
    <p className={styles.statusText} role="status">{message}</p>
    {tab === "posts" ? <>
      {compose && <form className={styles.panel} onSubmit={save}>
        <h2>{editId ? "Edit post" : "Create a post"}</h2>
        <div className={styles.fields}>
          <label>Title<input required maxLength={100} value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} /></label>
          <label>Post type<select value={draft.type} onChange={event => setDraft({ ...draft, type: event.target.value as Post["type"] })}>{postTypes.map(type => <option key={type}>{type}</option>)}</select></label>
        </div>
        <label>Post text<textarea required rows={5} maxLength={900} value={draft.body} onChange={event => setDraft({ ...draft, body: event.target.value })} /></label>
        <label>Cover photo <small>Optional · JPG, PNG or WebP</small><input type="file" accept="image/jpeg,image/png,image/webp" disabled={loadingCover} onChange={event => void loadCover(event.target.files?.[0])} /></label>
        {draft.cover && <div className={styles.coverPreview}><Image src={draft.cover} alt="" width={260} height={140} unoptimized /><button className={styles.textLink} type="button" onClick={() => setDraft({ ...draft, cover: "" })}>Remove cover photo</button></div>}
        <label>Optional link<input type="url" maxLength={350} value={draft.url} onChange={event => setDraft({ ...draft, url: event.target.value })} placeholder="https://…" /></label>
        {error && <p role="alert" className={styles.notice}>{error}</p>}
        <div className={styles.actions}>
          <button className={styles.button} type="submit" value="publish" disabled={loadingCover}>Publish post <ArrowRight size={17} /></button>
          <button className={styles.textLink} type="submit" value="draft" disabled={loadingCover}>Save as draft</button>
          <button className={styles.textLink} type="button" onClick={() => setCompose(false)}>Cancel</button>
        </div>
      </form>}
      <div className={styles.studioList}>{posts.length ? posts.map(post => <article className={styles.studioRow} key={post.id}>
        <div><p className={styles.kicker}>{post.published ? "Published" : "Draft"} · {post.type}</p><h3>{post.title}</h3><p>{post.body}</p></div>
        <div className={styles.actions}><button className={styles.textLink} type="button" onClick={() => openEditor(post)}>Edit</button>{post.published && <button className={styles.textLink} type="button" onClick={() => unpublish(post)}>Unpublish</button>}</div>
      </article>) : !compose && <p className={styles.empty}>No posts yet. Use New post to share a show announcement or an artist update.</p>}</div>
    </> : <div className={styles.studioList}>{orders.length ? orders.map(order => <article className={styles.studioRow} key={order.reference}>
      <div>
        <p className={styles.kicker}>{order.reference} · Test payment</p>
        <h3>{occasions.find(item => item.id === order.packageId)?.label}</h3>
        <p>{order.name} · {order.city} · {formatEventDate(order.eventDate)}</p>
        {order.notes && <p>{order.notes}</p>}
      </div>
      <label className={styles.orderStatus}><strong>{money(order.total)}</strong><span>Status</span>
        <select aria-label={`Status for ${order.reference}`} value={order.status} onChange={event => {
          const status = event.target.value as OrderStatus;
          updateStudio(data => ({ ...data, orders: data.orders.map(item => item.reference === order.reference ? { ...item, status } : item) }));
          setMessage("Order status updated.");
        }}>{statusOptions.map(status => <option key={status}>{status}</option>)}</select>
      </label>
    </article>) : <p className={styles.empty}>Orders appear here when a customer completes a test checkout. <Link className={styles.textLink} href={prince.path + "#events"}>View packages <ArrowUpRight size={16} /></Link></p>}</div>}
  </div></section>;
}
