#include <algorithm>
#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    std::vector<Trip> trips = {{3, 12}, {1, 28}};
    std::sort(trips.begin(), trips.end());
    std::cout << trips[0].cabin << "\n";
    return 0;
}
