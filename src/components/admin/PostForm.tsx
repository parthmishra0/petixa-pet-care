import Link from 'next/link';
import { savePost, deletePost } from '@/app/actions/blog';
import { ImageField } from '@/components/admin/Fields';
import MarkdownEditor from '@/components/admin/MarkdownEditor';
import type { Post } from '@/lib/blog';

export default function PostForm({ post }: { post?: Post }) {
  return (
    <>
      <form action={savePost} className="space-y-5">
        {post && <input type="hidden" name="id" value={post.id} />}
        <div className="card space-y-4 p-6">
          <div><label className="label" htmlFor="title">Title</label><input id="title" name="title" defaultValue={post?.title} required className="input" /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="slug">URL slug</label>
              <input id="slug" name="slug" defaultValue={post?.slug} placeholder="leave empty to build it from the title" className="input font-mono" />
              <p className="mt-1 text-xs text-gray-500">Page address: /blog/<span className="font-mono">{post?.slug ?? 'your-slug'}</span></p>
            </div>
            <div><label className="label" htmlFor="category">Category</label><input id="category" name="category" defaultValue={post?.category ?? 'General'} className="input" /></div>
          </div>
          <ImageField name="cover_url" label="Cover image" defaultValue={post?.cover_url ?? ''} folder="blog" hint="Wide images (16:9) look best." />
          <div><label className="label" htmlFor="excerpt">Excerpt</label><textarea id="excerpt" name="excerpt" rows={2} maxLength={400} defaultValue={post?.excerpt} className="input" placeholder="One or two sentences shown on the blog list." /></div>
          <div><label className="label" htmlFor="content">Content</label><MarkdownEditor name="content" defaultValue={post?.content} /></div>
          <div><label className="label" htmlFor="meta_description">SEO meta description</label><textarea id="meta_description" name="meta_description" rows={2} maxLength={300} defaultValue={post?.meta_description} className="input" placeholder="Shown in Google results. Around 150 characters." /></div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button name="intent" value="draft" className="btn-outline">Save draft</button>
          <button name="intent" value="publish" className="btn-primary">{post?.status === 'published' ? 'Save and keep published' : 'Publish'}</button>
          {post?.status === 'published' && <button name="intent" value="unpublish" className="btn-outline">Unpublish</button>}
          {post?.status === 'published' && <Link href={`/blog/${post.slug}`} target="_blank" className="ml-auto text-sm font-semibold text-brand underline">View live ↗</Link>}
        </div>
      </form>
      {post && (
        <form action={deletePost} className="mt-10 flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <input type="hidden" name="id" value={post.id} />
          <label className="flex items-center gap-2"><input type="checkbox" name="confirm" value="yes" />Delete this post permanently. This cannot be undone.</label>
          <button className="btn-outline btn-sm border-red-300 text-red-800">Delete post</button>
        </form>
      )}
    </>
  );
}
