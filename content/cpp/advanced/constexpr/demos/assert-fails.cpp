#include <iostream>

constexpr int wind_limit = 600;
static_assert(wind_limit < 100, "the wind limit is far too high");

int main() {
    std::cout << "limit " << wind_limit << "\n";
    return 0;
}
