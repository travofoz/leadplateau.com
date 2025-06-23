module.exports = {
  apps: [{
    name: "leadplateau.com",
    cwd: "/var/www/leadplateau.com",
    script: "npm",
    args: "start",
    env: {
      PORT: 3526,
      NODE_ENV: "production"
    }
  }]
}