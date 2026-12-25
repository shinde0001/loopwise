#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
#include <utility>
#include <vector>
#include <sqlite3.h>

struct CloseDb {
    void operator()(sqlite3* db) const { sqlite3_close(db); }
};
struct Finalize {
    void operator()(sqlite3_stmt* s) const { sqlite3_finalize(s); }
};
using Db = std::unique_ptr<sqlite3, CloseDb>;
using Statement = std::unique_ptr<sqlite3_stmt, Finalize>;

Db open_db(const std::string& name) {
    sqlite3* raw = nullptr;
    int result = sqlite3_open(name.c_str(), &raw);
    Db db(raw);
    if (result != SQLITE_OK) {
        throw std::runtime_error(sqlite3_errmsg(raw));
    }
    return db;
}

Statement prepare(sqlite3* db, const std::string& sql) {
    sqlite3_stmt* raw = nullptr;
    if (sqlite3_prepare_v2(db, sql.c_str(), -1, &raw, nullptr) != SQLITE_OK) {
        throw std::runtime_error(sqlite3_errmsg(db));
    }
    return Statement(raw);
}

void run(sqlite3* db, const std::string& sql) {
    Statement s = prepare(db, sql);
    if (sqlite3_step(s.get()) != SQLITE_DONE) {
        throw std::runtime_error(sqlite3_errmsg(db));
    }
}

int main() {
    Db first = open_db("/work/rides.db");
    run(first.get(), "CREATE TABLE ride (name TEXT PRIMARY KEY, free INTEGER NOT NULL)");
    run(first.get(), "INSERT INTO ride VALUES ('up', 4)");
    Db second = open_db("/work/rides.db");

    run(first.get(), "BEGIN");
    run(first.get(), "UPDATE ride SET free = free - 1 WHERE name = 'up'");
    try {
        run(second.get(), "UPDATE ride SET free = free - 1 WHERE name = 'up'");
    } catch (const std::runtime_error& e) {
        std::cout << "second counter: " << e.what() << "\n";
    }
    run(first.get(), "COMMIT");
    run(second.get(), "UPDATE ride SET free = free - 1 WHERE name = 'up'");
    std::cout << "second counter, after the commit: done\n";
    return 0;
}
