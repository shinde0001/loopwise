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

    int count = 0;
    for (const Trip& t : trips) {
        if (t.guests > 20) {
            std::cout << "Cabin " << t.cabin << ": " << t.guests << "\n";
            count++;
        }
    }
    std::cout << "Full trips: " << count << "\n";

    return 0;
}
