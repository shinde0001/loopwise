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
    Db db = open_db(":memory:");
    run(db.get(), "CREATE TABLE lift (id INTEGER PRIMARY KEY, name TEXT NOT NULL, seats INTEGER NOT NULL)");
    run(db.get(), "INSERT INTO lift (name, seats) VALUES ('Lindenhof', 8), ('Seebach', 4), ('Northern Peak', 40)");

    Statement big = prepare(db.get(), "SELECT name, seats FROM lift WHERE seats > ? ORDER BY seats DESC");
    sqlite3_bind_int(big.get(), 1, 5);
    while (sqlite3_step(big.get()) == SQLITE_ROW) {
        std::string name = reinterpret_cast<const char*>(sqlite3_column_text(big.get(), 0));
        std::cout << name << ": " << sqlite3_column_int(big.get(), 1) << " seats\n";
    }
    return 0;
}
