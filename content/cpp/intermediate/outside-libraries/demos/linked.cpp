#include <iostream>
#include <sqlite3.h>

int main() {
    if (sqlite3_libversion_number() > 3000000) {
        std::cout << "SQLite answers\n";
    }
    return 0;
}
