#include <iostream>

int main() {
    int load = 2460;
    int limit = 2400;

    std::cout << (load == limit) << "\n";
    std::cout << load << "\n";

    std::cout << (load = limit) << "\n";
    std::cout << load << "\n";

    return 0;
}
