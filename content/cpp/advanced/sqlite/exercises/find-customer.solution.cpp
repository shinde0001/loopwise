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
    run(db, "CREATE TABLE booking (id INTEGER PRIMARY KEY, name TEXT NOT NULL, lift INTEGER NOT NULL, seats INTEGER NOT NULL)");
    Statement add = prepare(db, "INSERT INTO booking (name, lift, seats) VALUES (?, ?, ?)");
    std::string name;
    int lift = 0;
    int seats = 0;
    // Each booking is typed as: name lift seats
    while (std::cin >> name >> lift >> seats) {
        sqlite3_bind_text(add.get(), 1, name.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_int(add.get(), 2, lift);
        sqlite3_bind_int(add.get(), 3, seats);
        sqlite3_step(add.get());
        sqlite3_reset(add.get());
    }
}

int main() {
    std::string wanted;
    std::cin >> wanted;
    Db db = open_db(":memory:");
    load(db.get());
    Statement found = prepare(db.get(), "SELECT id, lift, seats FROM booking WHERE name = ? ORDER BY id");
    sqlite3_bind_text(found.get(), 1, wanted.c_str(), -1, SQLITE_TRANSIENT);
    while (sqlite3_step(found.get()) == SQLITE_ROW) {
        std::cout << "booking " << sqlite3_column_int(found.get(), 0) << ": lift " << sqlite3_column_int(found.get(), 1)
                  << ", seats " << sqlite3_column_int(found.get(), 2) << "\n";
    }
    std::cout << "end\n";
    return 0;
}
