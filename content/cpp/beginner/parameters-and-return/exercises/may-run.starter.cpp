#include <iostream>

// Write the function may_run here.

int main() {
    int wind = 0;
    int load = 0;
    while (std::cin >> wind >> load) {
        std::cout << wind << " " << load << "\n";
    }
    return 0;
}
