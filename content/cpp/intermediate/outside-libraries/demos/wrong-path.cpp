#include <iostream>
#include <sqlite3/sqlite3.h>

int main() {
    std::cout << sqlite3_libversion_number() << "\n";
    return 0;
}
