#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

std::vector<Trip> atLeast(const std::vector<Trip>& trips, int limit) {
    std::vector<Trip> result;
    for (const Trip& t : trips) {
        if (t.guests >= limit) {
            result.push_back(t);
        }
    }
    return result;
}

int main() {
    std::vector<Trip> trips = {{3, 12}, {1, 28}, {5, 7}};
    std::vector<Trip> full = atLeast(trips, 10);
    std::cout << full.size() << " of " << trips.size() << "\n";
    return 0;
}
