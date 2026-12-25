#include <array>
#include <iostream>

constexpr std::array<int, 6> make_table() {
    std::array<int, 6> t{};
    for (int i = 0; i < 6; ++i) {
        t[i] = i * 36 / 10;
    }
    return t;
}

constexpr std::array<int, 6> kmh = make_table();
static_assert(kmh[5] == 18, "5 m/s must be 18 km/h");

int main() {
    for (int v : kmh) {
        std::cout << v << " ";
    }
    std::cout << "\n";
    return 0;
}
