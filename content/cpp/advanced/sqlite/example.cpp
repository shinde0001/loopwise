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
    run(db.get(), "CREATE TABLE booking (id INTEGER PRIMARY KEY, lift INTEGER NOT NULL, seats INTEGER NOT NULL)");

    Statement add = prepare(db.get(), "INSERT INTO booking (lift, seats) VALUES (?, ?)");
    std::vector<std::pair<int, int>> orders = {{4, 2}, {1, 3}, {4, 5}};
    for (const auto& [lift, seats] : orders) {
        sqlite3_bind_int(add.get(), 1, lift);
        sqlite3_bind_int(add.get(), 2, seats);
        sqlite3_step(add.get());
        sqlite3_reset(add.get());
    }

    Statement total = prepare(db.get(), "SELECT lift, SUM(seats) FROM booking GROUP BY lift ORDER BY lift");
    while (sqlite3_step(total.get()) == SQLITE_ROW) {
        int lift = sqlite3_column_int(total.get(), 0);
        int seats = sqlite3_column_int(total.get(), 1);
        std::cout << "lift " << lift << ": " << seats << " seats\n";
    }
    return 0;
}
