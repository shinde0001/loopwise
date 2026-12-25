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

int count_bookings(sqlite3* db) {
    Statement count = prepare(db, "SELECT COUNT(*) FROM booking");
    sqlite3_step(count.get());
    return sqlite3_column_int(count.get(), 0);
}

int main() {
    {
        Db db = open_db("/work/bookings.db");
        run(db.get(), "CREATE TABLE booking (id INTEGER PRIMARY KEY, lift INTEGER, seats INTEGER)");
        run(db.get(), "INSERT INTO booking (lift, seats) VALUES (4, 2)");
        run(db.get(), "INSERT INTO booking (lift, seats) VALUES (1, 3)");
        std::cout << "before the restart: " << count_bookings(db.get()) << " bookings\n";
    }   // the program closes the database here, as if it ended

    Db again = open_db("/work/bookings.db");
    std::cout << "after the restart: " << count_bookings(again.get()) << " bookings\n";
    return 0;
}
