#include <iostream>

constexpr int to_kmh(int metres_per_second) {
    return metres_per_second * 36 / 10;
}

static_assert(to_kmh(0) == 0, "no wind is no wind");
static_assert(to_kmh(10) == 36, "10 m/s must be 36 km/h");

int main() {
    int ms = 0;
    while (std::cin >> ms) {
        std::cout << ms << " m/s = " << to_kmh(ms) << " km/h\n";
    }
    return 0;
}
