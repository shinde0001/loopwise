#include <iostream>
#include <sqlite3.h>
#include <string>

// Store one trip: the lift and the riders. Use prepare, bind and step, as in the lesson.
void add_trip(sqlite3* db, const std::string& lift, int riders) {
    (void)db;
    (void)lift;
    (void)riders;
}

// Print the lifts whose total is at least `limit`, the biggest total first, as `Summit: 78`.
// Equal totals: alphabetical. When no lift qualifies, print `none`.
void print_busy(sqlite3* db, int limit) {
    std::cout << "not done yet\n";
    (void)db;
    (void)limit;
}

int main() {
    sqlite3* db = nullptr;
    sqlite3_open(":memory:", &db);
    sqlite3_exec(db, "CREATE TABLE trips (lift TEXT, riders INTEGER);", nullptr, nullptr, nullptr);
    int limit = 0;
    int count = 0;
    std::cin >> limit >> count;
    for (int i = 0; i < count; ++i) {
        std::string lift;
        int riders = 0;
        std::cin >> lift >> riders;
        add_trip(db, lift, riders);
    }
    print_busy(db, limit);
    sqlite3_close(db);
    return 0;
}
