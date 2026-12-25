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
    int looks = 0;
    for (int x : bookings) {
        ++looks;
        if (x == wanted) {
            std::cout << "found after " << looks << " looks\n";
            return 0;
        }
    }
    std::cout << "not found after " << looks << " looks\n";
    return 0;
}
