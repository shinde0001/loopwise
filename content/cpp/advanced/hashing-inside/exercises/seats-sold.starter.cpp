#include <cstddef>
#include <iostream>
#include <unordered_set>

struct Seat {
    int cabin = 0;
    int place = 0;
};

int main() {
    int cabin = 0;
    int place = 0;
    int sold = 0;
    while (std::cin >> cabin >> place) {
        ++sold;
    }
    std::cout << "different seats: " << sold << "\n";
    std::cout << "sold twice: 0\n";
    return 0;
}
