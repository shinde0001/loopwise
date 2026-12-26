#include <iostream>
#include <sqlite3.h>

int main() {
    sqlite3* db = nullptr;
    sqlite3_open(":memory:", &db);
    sqlite3_exec(db, "CREATE TABLE trips (lift TEXT, riders INTEGER);", nullptr, nullptr, nullptr);
    sqlite3_exec(db, "INSERT INTO trips VALUES ('Summit', 40), ('Valley', 25), ('Summit', 38), ('Ridge', 12);", nullptr, nullptr, nullptr);

    sqlite3_stmt* query = nullptr;
    sqlite3_prepare_v2(db, "SELECT COUNT(*) FROM trips;", -1, &query, nullptr);
    if (sqlite3_step(query) == SQLITE_ROW) {
        std::cout << "trips: " << sqlite3_column_int(query, 0) << "\n";
    }
    sqlite3_finalize(query);
    sqlite3_close(db);
    return 0;
}
