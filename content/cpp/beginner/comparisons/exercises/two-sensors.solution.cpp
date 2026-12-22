#include <cmath>
#include <iostream>

int main() {
    double first = 0.0;
    double second = 0.0;
    std::cin >> first >> second;

    double difference = std::abs(first - second);

    std::cout << std::boolalpha;
    std::cout << "First is higher: " << (first > second) << "\n";
    std::cout << "They agree: " << (difference < 2.0) << "\n";

    return 0;
}
