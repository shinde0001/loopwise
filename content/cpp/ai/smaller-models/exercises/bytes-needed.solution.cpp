#include <iostream>

int main() {
    long long numbers = 0;
    long long bits = 0;
    std::cin >> numbers >> bits;
    long long bytes = (numbers * bits + 7) / 8;
    std::cout << bytes << " bytes\n";
    return 0;
}
