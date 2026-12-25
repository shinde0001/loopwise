#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> bookings;
    int b = 0;
    while (std::cin >> b) {
        bookings.push_back(b);
    }
    for (std::size_t i = 0; i < bookings.size(); ++i) {
        for (std::size_t j = i + 1; j < bookings.size(); ++j) {
            if (bookings[i] == bookings[j]) {
                std::cout << "twice: " << bookings[i] << "\n";
                return 0;
            }
        }
    }
    std::cout << "all different\n";
    return 0;
}
