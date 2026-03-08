module.exports = {
  apps: [
    {
      name: "rhoard",
      script: "rhoard",
      args: "--pm2-hold",
      interpreter: "bun",
      cwd: process.cwd(),
      cron_restart: "*/30 * * * *",
      watch: false,
      instances: 1,
      autorestart: true,
      max_restarts: 10,
      env: {
        PATH: `${process.env.HOME}/.local/share/mise/shims:${process.env.PATH}`,
      },
    },
  ],
};
