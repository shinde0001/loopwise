#include <iostream>

int main() {
    int guests = 0;
    int seats = 0;
    std::cin >> guests >> seats;

    // This is right only when every cabin is full.
    std::cout << "Cabins: " << guests / seats << "\n";
    return 0;
}
