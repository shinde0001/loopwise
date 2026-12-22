#include <iomanip>
#include <iostream>
#include <string>

int main() {
    const std::string station = "Valley";
    const int guests = 18;
    const double wind = 7.25;

    // These lines work, but nobody can read them from the door. Make a board.
    std::cout << station << "\n";
    std::cout << guests << "\n";
    std::cout << wind << "\n";
    return 0;
}
