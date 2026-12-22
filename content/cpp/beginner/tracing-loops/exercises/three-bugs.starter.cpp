#include <iostream>

int main() {
    int days = 0;
    std::cin >> days;

    int sum = 1;
    for (int day = 1; day < days; day++) {
        int guests = 0;
        std::cin >> guests;
        sum += guests;
    }
    std::cout << "Guests: " << sum << "\n";
    std::cout << "Average: " << sum / days << "\n";
    return 0;
}
