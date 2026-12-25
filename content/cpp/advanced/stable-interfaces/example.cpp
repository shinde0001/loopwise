#include <iostream>

struct PriceOptions {
    int season = 0;
    bool child = false;
};

int price(int trip, PriceOptions options = {}) {
    int result = 20 + trip * 5 + options.season;
    if (options.child) {
        result = result / 2;
    }
    return result;
}

int main() {
    std::cout << price(4) << "\n";
    std::cout << price(4, {.season = 6}) << "\n";
    std::cout << price(4, {.child = true}) << "\n";
    return 0;
}
