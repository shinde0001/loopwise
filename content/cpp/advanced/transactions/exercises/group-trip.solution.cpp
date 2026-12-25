#include <iostream>
#include <memory>
#include <sstream>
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

// Takes seats on one ride. The table refuses a negative number of free seats.
void take(sqlite3* db, const std::string& ride, int seats) {
    Statement s = prepare(db, "UPDATE ride SET free = free - ? WHERE name = ?");
    sqlite3_bind_int(s.get(), 1, seats);
    sqlite3_bind_text(s.get(), 2, ride.c_str(), -1, SQLITE_TRANSIENT);
    if (sqlite3_step(s.get()) != SQLITE_DONE) {
        throw std::runtime_error(sqlite3_errmsg(db));
    }
    if (sqlite3_changes(db) != 1) {
        throw std::runtime_error("no such ride: " + ride);
    }
}

void show(sqlite3* db) {
    Statement s = prepare(db, "SELECT name, free FROM ride ORDER BY name DESC");
    while (sqlite3_step(s.get()) == SQLITE_ROW) {
        std::cout << sqlite3_column_text(s.get(), 0) << ": " << sqlite3_column_int(s.get(), 1) << " free\n";
    }
}

// Books the seats on every ride of the list, or on none of them.
void book_group(sqlite3* db, int seats, const std::vector<std::string>& rides) {
    Transaction t(db);
    for (const std::string& ride : rides) {
        take(db, ride, seats);
    }
    t.commit();
}

int main() {
    Db db = open_db(":memory:");
    run(db.get(), "CREATE TABLE ride (name TEXT PRIMARY KEY, free INTEGER NOT NULL CHECK (free >= 0))");
    run(db.get(), "INSERT INTO ride VALUES ('up', 6), ('middle', 3), ('down', 4)");
    std::string line;
    // Each group is typed as: seats ride ride ...
    while (std::getline(std::cin, line)) {
        std::istringstream words(line);
        int seats = 0;
        words >> seats;
        std::vector<std::string> rides;
        std::string ride;
        while (words >> ride) {
            rides.push_back(ride);
        }
        try {
            book_group(db.get(), seats, rides);
            std::cout << "group of " << seats << ": booked\n";
        } catch (const std::runtime_error& e) {
            std::cout << "group of " << seats << ": refused, " << e.what() << "\n";
        }
    }
    show(db.get());
    return 0;
}
