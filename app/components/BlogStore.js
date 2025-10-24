'use client';
let posts = [
  { slug:'ilk-yazi', title:'İlk Yazı', excerpt:'Merhaba blog!', content:'Bu, ilk blog yazımız.' },
  { slug:'ikinci-yazi', title:'İkinci Yazı', excerpt:'Daha fazlası geliyor', content:'İçerik burada...' },
];
export function getPosts() { return posts; }
export function getPost(slug) { return posts.find(p => p.slug === slug); }
export function addPost({ title, excerpt, content }) {
  const slug = title.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9\-]/g,'');
  const exists = posts.some(p => p.slug === slug);
  const finalSlug = exists ? `${slug}-${Date.now()}` : slug;
  const post = { slug: finalSlug, title, excerpt, content };
  posts = [post, ...posts];
  return post;
}
