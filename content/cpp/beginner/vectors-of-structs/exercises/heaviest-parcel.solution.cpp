#include <iostream>
#include <string>
#include <vector>

struct Parcel {
    std::string name;
    int weight = 0;
};

Parcel heaviest(const std::vector<Parcel>& parcels) {
    Parcel best = parcels.at(0);
    for (const Parcel& p : parcels) {
        if (p.weight > best.weight) {
            best = p;
        }
    }
    return best;
}

int main() {
    std::vector<Parcel> parcels;
    Parcel p;
    while (std::cin >> p.name >> p.weight) {
        parcels.push_back(p);
    }
    if (parcels.empty()) {
        std::cout << "No parcels\n";
    } else {
        Parcel best = heaviest(parcels);
        std::cout << best.name << " with " << best.weight << " kg\n";
    }
    return 0;
}
