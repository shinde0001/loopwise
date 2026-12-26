#include <iostream>
#include <sqlite3.h>

int main() {
    sqlite3* db = nullptr;
    sqlite3_open(":memory:", &db);
    sqlite3_exec(db, "CREATE TABLE trips (lift TEXT, riders INTEGER);", nullptr, nullptr, nullptr);
    int code = sqlite3_exec(db, "INSERT INTO trips VALUS ('Summit', 40);", nullptr, nullptr, nullptr);
    std::cout << (code == SQLITE_OK ? "inserted" : "refused") << "\n";
    std::cout << sqlite3_errmsg(db) << "\n";
    sqlite3_close(db);
    return 0;
}
