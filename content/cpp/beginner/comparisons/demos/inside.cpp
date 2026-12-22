#include <iostream>

int main() {
    std::cout << std::boolalpha;

    int load = 2360;
    int limit = 2400;
    bool tooHeavy = load > limit;

    load += 85;
    std::cout << load << " " << tooHeavy << "\n";

    tooHeavy = load > limit;
    std::cout << load << " " << tooHeavy << "\n";

    return 0;
}
