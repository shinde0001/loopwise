#include <iostream>
#include <vector>

struct Trip {
    int cabin = 0;
    int guests = 0;
};

int main() {
    std::vector<Trip> trips = {{3, 12}, {1, 28}};
    for (Trip t : trips) {
        t.guests = 0;
    }
    std::cout << trips[0].guests << "\n";
    return 0;
}
