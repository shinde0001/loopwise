#include <iostream>

int with_reserve(int& load) {
    load = load + 100;
    return load;
}

int main() {
    int load = 1500;
    std::cout << "With reserve: " << with_reserve(load) << "\n";
    std::cout << "Load: " << load << "\n";
    return 0;
}
