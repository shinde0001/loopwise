#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};

    // The second load was 350.
    // A late ride had a load of 480.

    std::cout << "Rides: " << loads.size() << "\n";
    return 0;
}
