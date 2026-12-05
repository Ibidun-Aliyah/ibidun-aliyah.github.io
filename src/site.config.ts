// Your words (name, headline, About page, skills...) live in src/content/site.json
// and can be edited from your posting page under "Edit my site".
import site from './content/site.json';

export const SITE = {
  ...site.profile,
  short: 'aliyah',
  // Where your posting page saves things. Leave as is unless the repo moves.
  repo: { owner: 'Ibidun-Aliyah', name: 'ibidun-aliyah.github.io', branch: 'source', posts: 'src/content/blog', images: 'public/images', siteFile: 'src/content/site.json', cv: 'public/cv/Aliyah-Ibidun-CV.pdf', photo: 'public/images/me.jpg' },
  // From Google Search Console → "HTML tag" verification. Paste only the content="..." value.
  googleVerification: '',
};
export const CONTENT = site;
