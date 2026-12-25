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

class Transaction {
public:
    explicit Transaction(sqlite3* db) : db_(db) { run(db_, "BEGIN"); }
    ~Transaction() {
        if (!done_) {
            sqlite3_exec(db_, "ROLLBACK", nullptr, nullptr, nullptr);
        }
    }
    Transaction(const Transaction&) = delete;
    Transaction& operator=(const Transaction&) = delete;
    void commit() {
        run(db_, "COMMIT");
        done_ = true;
    }

private:
    sqlite3* db_ = nullptr;
    bool done_ = false;
};

// Takes seats on one ride, but only if enough are free. Throws "full" otherwise.
void take(sqlite3* db, const std::string& ride, int seats) {
    Statement read = prepare(db, "SELECT free FROM ride WHERE name = ?");
    sqlite3_bind_text(read.get(), 1, ride.c_str(), -1, SQLITE_TRANSIENT);
    sqlite3_step(read.get());
    int free = sqlite3_column_int(read.get(), 0);
    Statement write = prepare(db, "UPDATE ride SET free = ? WHERE name = ?");
    sqlite3_bind_int(write.get(), 1, free - seats);
    sqlite3_bind_text(write.get(), 2, ride.c_str(), -1, SQLITE_TRANSIENT);
    sqlite3_step(write.get());
}

void show(sqlite3* db) {
    Statement s = prepare(db, "SELECT name, free FROM ride ORDER BY name DESC");
    while (sqlite3_step(s.get()) == SQLITE_ROW) {
        std::cout << sqlite3_column_text(s.get(), 0) << ": " << sqlite3_column_int(s.get(), 1) << " free\n";
    }
}


void book_trip(sqlite3* db, int seats) {
    Transaction t(db);
    take(db, "up", seats);
    take(db, "down", seats);
    t.commit();
}

int main() {
    Db db = open_db(":memory:");
    // This table has no CHECK. Only take can protect the seats.
    run(db.get(), "CREATE TABLE ride (name TEXT PRIMARY KEY, free INTEGER NOT NULL)");
    run(db.get(), "INSERT INTO ride VALUES ('up', 6), ('down', 4)");
    int seats = 0;
    // Each trip is typed as the number of seats.
    while (std::cin >> seats) {
        try {
            book_trip(db.get(), seats);
            std::cout << "trip for " << seats << ": booked\n";
        } catch (const std::runtime_error& e) {
            std::cout << "trip for " << seats << ": refused, " << e.what() << "\n";
        }
    }
    show(db.get());
    return 0;
}
