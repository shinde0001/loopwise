#include <algorithm>
#include <iostream>

int main() {
    int limit = 0;
    int load = 0;
    int seats = 0;
    std::cin >> limit >> load >> seats;

    int room = std::max(0, limit - load);
    std::cout << "Room: " << room << " kg\n";
    std::cout << "Get in: " << std::min(seats, room / 80) << "\n";
    return 0;
}
