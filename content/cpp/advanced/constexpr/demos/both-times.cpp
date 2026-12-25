#include <iostream>

constexpr int to_kmh(int metres_per_second) {
    return metres_per_second * 36 / 10;
}

int main() {
    constexpr int at_build = to_kmh(20);
    int typed = 0;
    std::cin >> typed;
    int at_run = to_kmh(typed);
    std::cout << "built in: " << at_build << ", from the input: " << at_run << "\n";
    return 0;
}
