#include <iostream>

int main() {
    int kg = 0;
    int total = 0;

    while (std::cin >> kg) {
        total += kg;
    }
    std::cout << "Total: " << total << " kg\n";
    return 0;
}
