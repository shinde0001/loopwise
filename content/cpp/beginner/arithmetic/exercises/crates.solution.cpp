#include <iostream>

int main() {
    int crates = 0;
    int perTrip = 0;
    std::cin >> crates >> perTrip;

    std::cout << "Full trips: " << crates / perTrip << "\n";
    std::cout << "Left over: " << crates % perTrip << "\n";
    return 0;
}
