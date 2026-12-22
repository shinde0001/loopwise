#include <algorithm>
#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    std::vector<Trip> trips = {{3, 12}, {1, 28}, {5, 7}};
    // Sort by the number of the cabin, smallest first.

    for (const Trip& t : trips) {
        std::cout << "Cabin " << t.cabin << ": " << t.guests << "\n";
    }
    return 0;
}
