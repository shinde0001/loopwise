#include <iostream>

int main() {
    int kg = 0;
    int total = 0;

    while (std::cin >> kg && kg != 0) {
        total += kg;
    }
    std::cout << "Total: " << total << " kg\n";
    return 0;
}
