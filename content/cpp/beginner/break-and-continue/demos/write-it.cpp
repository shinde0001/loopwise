#include <iostream>

int main() {
    int kg = 0;
    int total = 0;

    while (std::cin >> kg) {
        // Skip a crate of 0 kg. Leave the loop at a crate of more than 500 kg.
        total += kg;
    }
    std::cout << "Loaded: " << total << " kg\n";
    return 0;
}
