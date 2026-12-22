#include <iostream>

int main() {
    int guests = 18;
    std::cout << "Valley: " << guests << "\n";
    guests = guests - 5;
    std::cout << "Middle: " << guests << "\n";
    guests = guests + 9;
    std::cout << "Summit: " << guests << "\n";

    return 0;
}
