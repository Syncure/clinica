module.exports = {
  reactStrictMode: true,
  env: {
      SERVER : 'https://servidorodontotrends-nxt-twl-nde-apo-grp-production.up.railway.app/graphql',
      MAILER : 'https://servidorodontotrends-nxt-twl-nde-apo-grp-production.up.railway.app/',
    MAPBOX : 'pk.eyJ1Ijoic3luY3VyZSIsImEiOiJja3Q1Nm5ieG4wNWw3Mm5wY2NvbDZlcmZ1In0.DVBm7nkxoLg4nC2rviMlbw',
  },
  images: {
    domains: ['odontotrends.s3.amazonaws.com', 'odontotrends.s3.sa-east-1.amazonaws.com'],
    // format: 'image/*',
  },
}
