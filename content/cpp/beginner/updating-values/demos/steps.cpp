#include <iostream>

int main() {
    int guests = 0;
    guests += 4;
    guests += 3;
    guests -= 2;
    ++guests;
    std::cout << "In the cabin: " << guests << "\n";
    return 0;
}
