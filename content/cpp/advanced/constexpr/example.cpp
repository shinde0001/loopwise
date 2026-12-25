#include <array>
#include <iostream>

constexpr int wind_limit = 20;

constexpr int to_kmh(int metres_per_second) {
    return metres_per_second * 36 / 10;
}

static_assert(to_kmh(10) == 36, "10 m/s must be 36 km/h");
static_assert(to_kmh(wind_limit) < 300, "the limit is far too high");

int main() {
    constexpr int limit_kmh = to_kmh(wind_limit);
    std::array<int, 3> gusts = {12, 18, 25};
    for (int g : gusts) {
        int kmh = to_kmh(g);
        std::cout << g << " m/s = " << kmh << " km/h: " << (kmh > limit_kmh ? "stop" : "go") << "\n";
    }
    return 0;
}
