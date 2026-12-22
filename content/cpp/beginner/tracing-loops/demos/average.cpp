#include <iostream>

int main() {
    int guests = 0;
    int cars = 0;
    int sum = 0;

    while (std::cin >> guests) {
        sum += guests;
        cars++;
    }
    std::cout << "Average: " << sum / cars << "\n";
    return 0;
}
