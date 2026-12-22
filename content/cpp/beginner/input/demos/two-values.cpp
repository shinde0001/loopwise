#include <iostream>

int main() {
    int car = 0;
    int guests = 0;
    std::cout << "Car and guests? ";
    std::cin >> car >> guests;
    std::cout << "Car " << car << ": " << guests << " guests\n";
    return 0;
}
