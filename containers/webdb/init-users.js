db = db.getSiblingDB('admin');

db.createUser({
  user: "admin",
  pwd: "CawaTezu73",
  roles: [{
    role: "userAdminAnyDatabase",
    db: "admin"
  }, {
    role: "clusterAdmin",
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
  user: "ddm",
  pwd: "CawaTezu73",
  roles: [{
    role: "readWrite",
    db: "meteor"
  }, {
    role: "read",
    db: "local"
  }]
});

db.createUser({
  user: "ddmWeb",
  pwd: "CawaTezu73",
  roles: [{
    role: "readWrite",
    db: "meteor"
  }, {
    role: "readWrite",
    db: "local"
  }, {
    role: "read",
    db: "admin"
  }, {
    role: "clusterAdmin",
    db: "admin"
  }, {
    role: "backup",
    db: "admin"
  }, {
    role: "readWrite",
    db: "staging"
  }]
});
