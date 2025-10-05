/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://vivotome.cl',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ['/admin/*', '/private/*'],
  additionalPaths: async (config) => {
    const lugaresData = require('./src/data/lugares.json');
    
    return lugaresData.map((lugar) => ({
      loc: `/lugares/${lugar.id}`,
      lastmod: new Date().toISOString(),
      changefreq: 'monthly',
      priority: 0.7,
    }));
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/private/'],
      },
    ],
    additionalSitemaps: [
      'https://vivotome.cl/sitemap.xml',
    ],
  },
}
