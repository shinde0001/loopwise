#include <iostream>

int main() {
    int limit = 40;
    auto too_windy = [](int w) {
        return w > limit;
    };
    std::cout << too_windy(45) << "\n";
    return 0;
}
