#include <iostream>
#include <vector>

int main() {
    std::vector<int> guests = {4, 7, 2};

    // Add a ride with 6 guests here.

    std::cout << "Rides: " << guests.size() << "\n";
    std::cout << "Last: " << guests.back() << "\n";
    return 0;
}
