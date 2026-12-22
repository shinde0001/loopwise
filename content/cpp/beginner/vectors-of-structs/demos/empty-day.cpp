#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    std::vector<Trip> trips;
    Trip best = trips.at(0);
    std::cout << best.cabin << "\n";
    return 0;
}
