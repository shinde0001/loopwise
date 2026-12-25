#include <array>
#include <iostream>

int main() {
    std::array<int, 6> guests = {12, 0, 25, 30, 8, 19};
    int total = 0;
    for (int g : guests) {
        total += g;
    }
    std::cout << guests.size() << " cabins, " << total << " guests\n";
    std::cout << "Cabin 3: " << guests[2] << "\n";
    return 0;
}
