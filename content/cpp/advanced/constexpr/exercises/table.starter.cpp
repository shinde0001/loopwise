#include <array>
#include <iostream>

int main() {
    std::array<int, 11> fares{};
    for (int stop = 0; stop <= 10; ++stop) {
        fares[stop] = 200 + stop * 150;
    }
    int stop = 0;
    while (std::cin >> stop) {
        if (stop < 0 || stop > 10) {
            std::cout << "no stop " << stop << "\n";
        } else {
            std::cout << "stop " << stop << ": " << fares[stop] << " cents\n";
        }
    }
    return 0;
}
