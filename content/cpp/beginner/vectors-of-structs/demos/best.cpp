#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    std::vector<Trip> trips = {{3, 12}, {1, 28}, {5, 7}};
    Trip best = trips[0];
    for (const Trip& t : trips) {
        if (t.guests > best.guests) {
            best = t;
        }
    }
    std::cout << "Fullest: cabin " << best.cabin << "\n";
    return 0;
}
