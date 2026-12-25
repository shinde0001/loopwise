#include <array>
#include <iostream>

int main() {
    std::array<int, 6> guests = {};
    for (int& g : guests) {
        std::cin >> g;
    }
    // Print the total, and the number of the fullest cabin.
    return 0;
}
