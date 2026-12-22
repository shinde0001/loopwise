#include <algorithm>
#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    std::vector<Trip> trips = {{3, 12}, {1, 28}, {5, 7}};
    trips.push_back({2, 19});

    std::sort(trips.begin(), trips.end(), [](const Trip& a, const Trip& b) {
        return a.guests > b.guests;
    });

    for (const Trip& t : trips) {
        if (t.guests >= 10) {
            std::cout << "Cabin " << t.cabin << ": " << t.guests << "\n";
        }
    }
    return 0;
}
