#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<Trip> trips;
    for (int i = 0; i < n; i++) {
        Trip t;
        std::cin >> t.cabin >> t.guests;
        trips.push_back(t);
    }

    // Show every trip with more than 20 guests. Then show how many there were.

    return 0;
}
