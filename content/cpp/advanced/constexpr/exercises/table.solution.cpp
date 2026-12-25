#include <array>
#include <iostream>

constexpr std::array<int, 11> make_fares() {
    std::array<int, 11> fares{};
    for (int stop = 0; stop <= 10; ++stop) {
        fares[stop] = 200 + stop * 150;
    }
    return fares;
}

constexpr std::array<int, 11> fares = make_fares();
static_assert(fares[10] == 1700, "the last stop costs 1700 cents");

int main() {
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
