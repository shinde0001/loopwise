#include <iostream>

int main() {
    int load = 2460;
    int limit = 2400;

    bool tooHeavy = load > limit;

    std::cout << std::boolalpha;
    std::cout << "Too heavy: " << tooHeavy << "\n";
    std::cout << "Exactly full: " << (load == limit) << "\n";
    std::cout << "May leave: " << (load <= limit) << "\n";

    return 0;
}
