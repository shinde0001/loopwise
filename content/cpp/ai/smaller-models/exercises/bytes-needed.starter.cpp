#include <iostream>

int main() {
    long long numbers = 0;
    long long bits = 0;
    std::cin >> numbers >> bits;
    // A byte has 8 bits. Round up: a rest of bits still needs a whole byte.
    long long bytes = numbers * bits / 8;
    std::cout << bytes << " bytes\n";
    return 0;
}
