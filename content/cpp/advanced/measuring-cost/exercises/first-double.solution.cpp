#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> bookings;
    int b = 0;
    while (std::cin >> b) {
        bookings.push_back(b);
    }
    std::sort(bookings.begin(), bookings.end());
    for (std::size_t i = 1; i < bookings.size(); ++i) {
        if (bookings[i] == bookings[i - 1]) {
            std::cout << "twice: " << bookings[i] << "\n";
            return 0;
        }
    }
    std::cout << "all different\n";
    return 0;
}
