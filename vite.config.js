import {existsSync} from 'node:fs';
import {defineConfig, loadEnv} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({mode})=>{
  const site=(loadEnv(mode,process.cwd()).VITE_SITE_URL||'').replace(/\/$/,'');
  const seo={
    name:'seo',
    transformIndexHtml:html=>site?html.replaceAll('content="/evin-profile.jpg"',`content="${site}/evin-profile.jpg"`).replace('</head>',`<link rel="canonical" href="${site}/"/><meta property="og:url" content="${site}/"/></head>`):html,
    generateBundle(){
      this.emitFile({type:'asset',fileName:'robots.txt',source:`User-agent: *\nAllow: /\n${site?`Sitemap: ${site}/sitemap.xml\n`:''}`});
      if(site)this.emitFile({type:'asset',fileName:'sitemap.xml',source:`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>`});
    }
  };
  return {plugins:[react(),seo],define:{__HAS_CV__:JSON.stringify(existsSync('public/evin-ryan-rey-cv.pdf'))}};
});
