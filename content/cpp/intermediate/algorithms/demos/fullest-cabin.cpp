#include <algorithm>
#include <iostream>
#include <vector>

struct Cabin {
    int number = 0;
    int guests = 0;
};

int main() {
    std::vector<Cabin> cabins = {{1, 12}, {2, 30}, {3, 0}, {4, 25}};
    auto fewer = [](const Cabin& a, const Cabin& b) { return a.guests < b.guests; };
    auto most = std::max_element(cabins.begin(), cabins.end(), fewer);
    auto least = std::min_element(cabins.begin(), cabins.end(), fewer);
    std::cout << "Fullest: cabin " << most->number << "\n";
    std::cout << "Emptiest: cabin " << least->number << "\n";
    return 0;
}
