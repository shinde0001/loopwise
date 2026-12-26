#include <iostream>
#include <sqlite3.h>
#include <string>

void add_trip(sqlite3* db, const std::string& lift, int riders) {
    sqlite3_stmt* insert = nullptr;
    sqlite3_prepare_v2(db, "INSERT INTO trips VALUES (?1, ?2);", -1, &insert, nullptr);
    sqlite3_bind_text(insert, 1, lift.c_str(), -1, SQLITE_TRANSIENT);
    sqlite3_bind_int(insert, 2, riders);
    sqlite3_step(insert);
    sqlite3_finalize(insert);
}

void print_totals(sqlite3* db) {
    sqlite3_stmt* query = nullptr;
    sqlite3_prepare_v2(db, "SELECT lift, SUM(riders) FROM trips GROUP BY lift ORDER BY lift;", -1, &query, nullptr);
    bool any = false;
    while (sqlite3_step(query) == SQLITE_ROW) {
        std::cout << sqlite3_column_text(query, 0) << ": " << sqlite3_column_int(query, 1) << "\n";
        any = true;
    }
    sqlite3_finalize(query);
    if (!any) {
        std::cout << "no trips today\n";
    }
}

int main() {
    sqlite3* db = nullptr;
    sqlite3_open(":memory:", &db);
    sqlite3_exec(db, "CREATE TABLE trips (lift TEXT, riders INTEGER);", nullptr, nullptr, nullptr);
    int count = 0;
    std::cin >> count;
    for (int i = 0; i < count; ++i) {
        std::string lift;
        int riders = 0;
        std::cin >> lift >> riders;
        add_trip(db, lift, riders);
    }
    print_totals(db);
    sqlite3_close(db);
    return 0;
}
