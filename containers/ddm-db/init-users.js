db = db.getSiblingDB('admin');

db.createUser({
  user: "admin",
  pwd: "CawaTezu73",
  roles: [{
    role: "userAdminAnyDatabase",
    db: "admin"
  }, {
    role: "read",
    db: "admin"
  }, {
    role: "readWrite",
    db: "local"
  }]
});

db.createUser({
  user: "oplogger",
  pwd: "CawaTezu73",
  roles: [{
    role: "read",
    db: "local"
  }]
});

db.createUser({
  user: "ddmWeb",
  pwd: "CawaTezu73",
  roles: [{
    role: "readWrite",
    db: "config"
  }, {
    role: "readWrite",
    db: "local"
  }, {
    role: "read",
    db: "admin"
  }]
});
