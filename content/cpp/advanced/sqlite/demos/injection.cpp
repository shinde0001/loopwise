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
    run(db.get(), "CREATE TABLE booking (id INTEGER PRIMARY KEY, name TEXT, seats INTEGER)");
    run(db.get(), "INSERT INTO booking (name, seats) VALUES ('Weber', 2), ('Okafor', 4), ('Lund', 1)");

    // What a stranger typed into the name field of the counter:
    std::string name = "nobody' OR '1'='1";

    Statement pasted = prepare(db.get(), "SELECT COUNT(*) FROM booking WHERE name = '" + name + "'");
    sqlite3_step(pasted.get());
    std::cout << "pasted into the SQL: " << sqlite3_column_int(pasted.get(), 0) << " bookings found\n";

    Statement bound = prepare(db.get(), "SELECT COUNT(*) FROM booking WHERE name = ?");
    sqlite3_bind_text(bound.get(), 1, name.c_str(), -1, SQLITE_TRANSIENT);
    sqlite3_step(bound.get());
    std::cout << "given with ?: " << sqlite3_column_int(bound.get(), 0) << " bookings found\n";
    return 0;
}
