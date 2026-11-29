const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const projectRoot = path.join(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(projectRoot, name), "utf8");

const mounts = [
  ["/lessons", "lessonRoutes"],
  ["/orders", "orderRoutes"],
  ["/teachers", "teacherRoutes"],
  ["/search", "searchRoutes"],
  ["/enrolment", "enrolmentRoutes"],
  ["/admin", "adminRoutes"]
];

const endpoints = [
  ["routes/lessonRoutes.js", "get", "/"],
  ["routes/lessonRoutes.js", "post", "/post"],
  ["routes/lessonRoutes.js", "put", "/:id"],
  ["routes/orderRoutes.js", "post", "/"],
  ["routes/orderRoutes.js", "get", "/"],
  ["routes/teacherRoutes.js", "post", "/"],
  ["routes/teacherRoutes.js", "get", "/"],
  ["routes/teacherRoutes.js", "get", "/:id/lessons"],
  ["routes/searchRoutes.js", "get", "/"],
  ["routes/enrolmentRoutes.js", "get", "/:lessonid"],
  ["routes/adminRoutes.js", "post", "/login"]
];

test("existing app.js mounts remain present", () => {
  const app = read("app.js");
  for (const [base, routeVar] of mounts) {
    assert.ok(
      app.includes(`app.use("${base}", ${routeVar});`),
      `Missing ${base} -> ${routeVar}`
    );
  }
});

test("original HTTP method and router path pairs remain present", () => {
  for (const [filename, method, route] of endpoints) {
    const source = read(filename);
    assert.ok(
      source.includes(`router.${method}("${route}"`),
      `Missing ${method.toUpperCase()} ${route} in ${filename}`
    );
  }
});

test("Mongoose models use the original collection names", () => {
  for (const [model, collection] of [
    ["Lesson", "lesson"],
    ["Teacher", "teacher"],
    ["Order", "order"],
    ["Admin", "admin"]
  ]) {
    assert.match(read(`models/${model}.js`), new RegExp(`collection: "${collection}"`));
  }
});

test("controllers and database module do not use the old native collection helper", () => {
  for (const subdir of ["controllers", "db"]) {
    for (const entry of fs.readdirSync(path.join(projectRoot, subdir))) {
      assert.ok(!read(`${subdir}/${entry}`).includes("getCollection("));
    }
  }
});
