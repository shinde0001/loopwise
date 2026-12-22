#include <algorithm>
#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    std::vector<Trip> trips = {{3, 12}, {1, 28}, {5, 12}, {2, 12}};
    std::sort(trips.begin(), trips.end(), [](const Trip& a, const Trip& b) {
        if (a.guests != b.guests) {
            return a.guests > b.guests;
        }
        return a.cabin < b.cabin;
    });
    for (const Trip& t : trips) {
        std::cout << "Cabin " << t.cabin << ": " << t.guests << "\n";
    }
    return 0;
}
