#include <iostream>
#include <vector>

int main() {
    int wanted = 0;
    std::cin >> wanted;
    std::vector<int> bookings;
    int b = 0;
    while (std::cin >> b) {
        bookings.push_back(b);
    }
    std::cout << "not found after 0 looks\n";
    return 0;
}
