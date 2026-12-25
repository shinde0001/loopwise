#include <iostream>

int main() {
    int limit = 40;
    auto copied = [limit](int w) { return w > limit; };
    auto shared = [&limit](int w) { return w > limit; };
    limit = 50;
    std::cout << "copied: " << (copied(45) ? "too windy" : "fine") << "\n";
    std::cout << "shared: " << (shared(45) ? "too windy" : "fine") << "\n";
    return 0;
}
