module.exports = {
  apps: [
    {
      name: 'imob-experience-os',
      script: 'npm',
      args: 'start',
      cwd: './',
      env: {
        NODE_ENV: 'production',
        PORT: 3005
      }
    },
    {
      name: 'whatsapp-api',
      script: 'index.js',
      cwd: './whatsapp-api',
      env: {
        NODE_ENV: 'production',
        PORT: 3006
      }
    }
  ]
};
