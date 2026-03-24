const hana = require('@sap/hana-client');
const conn_params = {
  serverNode: process.env.HANA_SERVER,
  uid: process.env.HANA_USER,
  pwd: process.env.HANA_PASS
};

function getConnection() {
  const conn = hana.createConnection();
  conn.connect(conn_params);
  return conn;
}

function prepareAndExec(conn, sql, params = []) {
  return new Promise((resolve, reject) => {
    conn.prepare(sql, (err, statement) => {
      if (err) return reject(err);

      statement.exec(params, (err, result) => {
        if (err) return reject(err);

        resolve(result);
      });
    });
  });
}

module.exports = { getConnection, prepareAndExec };