#include <iostream>
#include <string>
#include <vector>

struct Parcel {
    std::string name;
    int weight = 0;
};

// Write the function heaviest here.

int main() {
    std::vector<Parcel> parcels;
    Parcel p;
    while (std::cin >> p.name >> p.weight) {
        parcels.push_back(p);
    }

    return 0;
}
