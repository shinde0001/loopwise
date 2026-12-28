#include <array>
#include <iostream>
#include <string>

int main() {
    const std::array<std::string, 3> names{"valley", "middle", "summit"};
    const std::array<int, 3> wanted{5, 2, 6};
    const int weight = 3;
    for (int code = 0; code < 3; ++code) {
        std::cout << names[code] << ": code " << code << ", model says " << weight * code
                  << ", wanted " << wanted[code] << "\n";
    }
    return 0;
}
