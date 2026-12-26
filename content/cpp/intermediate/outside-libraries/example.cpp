#include <iostream>
#include <sqlite3.h>

bool run(sqlite3* db, const char* sql) {
    return sqlite3_exec(db, sql, nullptr, nullptr, nullptr) == SQLITE_OK;
}

int main() {
    sqlite3* db = nullptr;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        std::cout << "cannot open the database\n";
        return 1;
    }
    run(db, "CREATE TABLE trips (lift TEXT, riders INTEGER);");
    run(db, "INSERT INTO trips VALUES ('Summit', 40), ('Valley', 25), ('Summit', 38);");

    sqlite3_stmt* query = nullptr;
    sqlite3_prepare_v2(db, "SELECT lift, SUM(riders) FROM trips GROUP BY lift ORDER BY lift;", -1, &query, nullptr);
    while (sqlite3_step(query) == SQLITE_ROW) {
        std::cout << sqlite3_column_text(query, 0) << ": " << sqlite3_column_int(query, 1) << "\n";
    }
    sqlite3_finalize(query);
    sqlite3_close(db);
    return 0;
}
