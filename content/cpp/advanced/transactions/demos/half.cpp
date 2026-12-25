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

// Takes seats on one ride. The table refuses a negative number of free seats.
void take(sqlite3* db, const std::string& ride, int seats) {
    Statement s = prepare(db, "UPDATE ride SET free = free - ? WHERE name = ?");
    sqlite3_bind_int(s.get(), 1, seats);
    sqlite3_bind_text(s.get(), 2, ride.c_str(), -1, SQLITE_TRANSIENT);
    if (sqlite3_step(s.get()) != SQLITE_DONE) {
        throw std::runtime_error(sqlite3_errmsg(db));
    }
}

void show(sqlite3* db) {
    Statement s = prepare(db, "SELECT name, free FROM ride ORDER BY name DESC");
    while (sqlite3_step(s.get()) == SQLITE_ROW) {
        std::cout << "  " << sqlite3_column_text(s.get(), 0) << ": " << sqlite3_column_int(s.get(), 1) << " free\n";
    }
}

// The same trip, without a transaction.
void book_trip(sqlite3* db, int seats) {
    take(db, "up", seats);
    take(db, "down", seats);
}

int main() {
    Db db = open_db(":memory:");
    run(db.get(), "CREATE TABLE ride (name TEXT PRIMARY KEY, free INTEGER NOT NULL CHECK (free >= 0))");
    run(db.get(), "INSERT INTO ride VALUES ('up', 4), ('down', 2)");
    try {
        book_trip(db.get(), 3);
    } catch (const std::runtime_error& e) {
        std::cout << "trip for 3: refused, " << e.what() << "\n";
    }
    show(db.get());
    return 0;
}
