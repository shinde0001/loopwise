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

int free_seats(sqlite3* db) {
    Statement s = prepare(db, "SELECT free FROM ride WHERE name = 'up'");
    sqlite3_step(s.get());
    return sqlite3_column_int(s.get(), 0);
}

void set_free(sqlite3* db, int free) {
    Statement s = prepare(db, "UPDATE ride SET free = ? WHERE name = 'up'");
    sqlite3_bind_int(s.get(), 1, free);
    sqlite3_step(s.get());
}

int main() {
    Db db = open_db(":memory:");
    run(db.get(), "CREATE TABLE ride (name TEXT PRIMARY KEY, free INTEGER NOT NULL)");
    run(db.get(), "INSERT INTO ride VALUES ('up', 1)");

    // Two counters, one after the other, exactly as it can happen at the same time:
    int seen_by_a = free_seats(db.get());
    int seen_by_b = free_seats(db.get());
    if (seen_by_a >= 1) {
        set_free(db.get(), seen_by_a - 1);
        std::cout << "counter A sold the last seat\n";
    }
    if (seen_by_b >= 1) {
        set_free(db.get(), seen_by_b - 1);
        std::cout << "counter B sold the last seat\n";
    }
    std::cout << "free now: " << free_seats(db.get()) << "\n";
    return 0;
}
