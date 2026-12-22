#include <iostream>

int main() {
    // Weights of the car Edelweiss, in kilograms.
    const int empty_car = 1'900;
    const int max_total = 4'500;
    int load = 912;

    auto total = empty_car + load;
    std::cout << "Total: " << total << " kg" << "\n";
    std::cout << "Free: " << max_total - total << " kg" << "\n";

    return 0;
}
