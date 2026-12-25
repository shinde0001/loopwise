#include <algorithm>
#include <iostream>
#include <vector>

struct Cabin {
    int number = 0;
    int guests = 0;
};

int main() {
    std::vector<Cabin> cabins;
    Cabin c;
    while (std::cin >> c.number >> c.guests) {
        cabins.push_back(c);
    }
    if (cabins.empty()) {
        std::cout << "no cabins\n";
        return 0;
    }
    auto fewer = [](const Cabin& a, const Cabin& b) { return a.guests < b.guests; };
    auto most = std::max_element(cabins.begin(), cabins.end(), fewer);
    auto least = std::min_element(cabins.begin(), cabins.end(), fewer);
    std::cout << "fullest: cabin " << most->number << " (" << most->guests << ")\n";
    std::cout << "emptiest: cabin " << least->number << " (" << least->guests << ")\n";
    return 0;
}
