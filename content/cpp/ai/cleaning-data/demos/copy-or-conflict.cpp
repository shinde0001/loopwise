#include <iostream>
#include <vector>

struct Reading {
    int minute;
    double degrees;
};

int main() {
    const std::vector<Reading> raw{{4, 30.4}, {4, 30.4}, {5, 30.1}, {5, 33.9}};
    for (std::size_t i = 1; i < raw.size(); ++i) {
        if (raw[i].minute != raw[i - 1].minute) {
            continue;
        }
        if (raw[i].degrees == raw[i - 1].degrees) {
            std::cout << "minute " << raw[i].minute << ": the same reading twice, a copy\n";
        } else {
            std::cout << "minute " << raw[i].minute << ": two different readings, a conflict\n";
        }
    }
    return 0;
}
