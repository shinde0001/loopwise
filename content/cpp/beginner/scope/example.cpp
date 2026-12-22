#include <iostream>

const int max_load = 2000;

int free_load(int load) {
    int rest = max_load - load;
    if (rest < 0) {
        rest = 0;
    }
    return rest;
}

int main() {
    int load = 1500;
    int rest = free_load(load);
    std::cout << load << " " << rest << "\n";
    rest = free_load(2500);
    std::cout << load << " " << rest << "\n";
    return 0;
}
