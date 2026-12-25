#include <iostream>
#include <string>

int main() {
    int total = 0;
    int amount = 0;
    std::string unit;
    while (std::cin >> amount >> unit) {
        total += amount;
    }
    std::cout << "total: " << total << " s\n";
    return 0;
}
