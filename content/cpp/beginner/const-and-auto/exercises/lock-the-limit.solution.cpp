#include <iostream>

int main() {
    const int max_guests = 45;
    int guests = 37;
    std::cout << "Guests: " << guests << " of " << max_guests << "\n";
    std::cout << "Free: " << max_guests - guests << "\n";

    return 0;
}
