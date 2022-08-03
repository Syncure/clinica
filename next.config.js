module.exports = {
  reactStrictMode: true,
  env: {
    SERVER : 'http://localhost:4000/graphql',
    MAILER : 'http://localhost:4000/',
    MAPBOX_KEY : 'pk.eyJ1Ijoic3luY3VyZSIsImEiOiJja3Q1Nm5ieG4wNWw3Mm5wY2NvbDZlcmZ1In0.DVBm7nkxoLg4nC2rviMlbw'
  },
  images: {
    domains: ['odontotrends.s3.amazonaws.com', 'odontotrends.s3.sa-east-1.amazonaws.com'],
    // format: 'image/*',
  },
}
