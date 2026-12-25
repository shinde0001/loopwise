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

void load(sqlite3* db) {
    run(db, "CREATE TABLE booking (id INTEGER PRIMARY KEY, lift INTEGER NOT NULL, seats INTEGER NOT NULL)");
    Statement add = prepare(db, "INSERT INTO booking (lift, seats) VALUES (?, ?)");
    int lift = 0;
    int seats = 0;
    // Each booking is typed as: lift seats
    while (std::cin >> lift >> seats) {
        sqlite3_bind_int(add.get(), 1, lift);
        sqlite3_bind_int(add.get(), 2, seats);
        sqlite3_step(add.get());
        sqlite3_reset(add.get());
    }
}

int main() {
    int least = 0;
    std::cin >> least;
    Db db = open_db(":memory:");
    load(db.get());
    Statement busy = prepare(db.get(), "SELECT lift, SUM(seats) AS total FROM booking GROUP BY lift HAVING total >= ? ORDER BY total DESC, lift");
    sqlite3_bind_int(busy.get(), 1, least);
    while (sqlite3_step(busy.get()) == SQLITE_ROW) {
        std::cout << "lift " << sqlite3_column_int(busy.get(), 0) << ": " << sqlite3_column_int(busy.get(), 1) << " seats\n";
    }
    std::cout << "end\n";
    return 0;
}
