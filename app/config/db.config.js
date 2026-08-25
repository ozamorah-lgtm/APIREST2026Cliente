module.exports = {
  HOST: "ep-square-brook-air85nsp-pooler.c-4.us-east-1.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_giBKIvDh9Jf6",
  DB: "neondb",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};