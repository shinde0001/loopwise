#include <iostream>

int main() {
    // Weights in kilograms.
    const int empty_car = 2100;
    int load = 640;
    int total = empty_car + load;
    std::cout << "Total: " << total << " kg" << "\n";

    return 0;
}
