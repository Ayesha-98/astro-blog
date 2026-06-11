export const prerender = false;

export async function POST({ request, locals }: { request: Request; locals: any }) {
  try {
    const formData = await request.formData();
    const title = formData.get('title');
    const slug = formData.get('slug');
    const content = formData.get('content');
    
    const db = locals.runtime.env.DB;
    
    // Insert the post
    await db.prepare(
      'INSERT INTO posts (title, slug, content) VALUES (?, ?, ?)'
    ).bind(title, slug, content).run();
    
    // Fix the redirect URL - make sure it's absolute
    const url = new URL(`/post/${slug}`, request.url);
    return Response.redirect(url.toString(), 303);
    
  } catch (error: any) {
    console.error('Create post error:', error);
    return new Response(`Error: ${error.message}`, { status: 500 });
  }
}
