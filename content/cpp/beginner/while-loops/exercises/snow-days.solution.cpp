#include <iostream>

int main() {
    int snow = 0;
    std::cin >> snow;

    int days = 0;
    while (snow > 0) {
        snow -= 7;
        days++;
    }

    std::cout << "Days: " << days << "\n";
    return 0;
}
