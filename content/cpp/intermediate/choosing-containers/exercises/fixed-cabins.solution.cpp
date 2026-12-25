#include <array>
#include <iostream>

int main() {
    std::array<int, 6> guests = {};
    for (int& g : guests) {
        std::cin >> g;
    }
    int total = 0;
    std::size_t fullest = 0;
    for (std::size_t i = 0; i < guests.size(); i++) {
        total += guests[i];
        if (guests[i] > guests[fullest]) {
            fullest = i;
        }
    }
    std::cout << "Total: " << total << "\n";
    std::cout << "Fullest: cabin " << fullest + 1 << "\n";
    return 0;
}
