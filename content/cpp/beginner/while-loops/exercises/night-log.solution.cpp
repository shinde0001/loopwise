#include <iostream>

int main() {
    int wind = 0;
    int count = 0;
    int sum = 0;

    while (std::cin >> wind) {
        count++;
        sum += wind;
    }

    std::cout << "Readings: " << count << "\n";
    std::cout << "Sum: " << sum << "\n";
    return 0;
}
