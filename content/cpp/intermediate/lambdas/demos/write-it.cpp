#include <algorithm>
#include <iostream>
#include <vector>

struct Cabin {
    int number = 0;
    int guests = 0;
};

int main() {
    std::vector<Cabin> cabins = {{1, 12}, {2, 30}, {3, 0}, {4, 25}};
    int seats = 30;
    auto full = [seats](const Cabin& c) { return c.guests == seats; };
    std::cout << "Full cabins: " << std::count_if(cabins.begin(), cabins.end(), full) << "\n";
    std::sort(cabins.begin(), cabins.end(), [](const Cabin& a, const Cabin& b) {
        return a.guests > b.guests;
    });
    for (const Cabin& c : cabins) {
        std::cout << "Cabin " << c.number << ": " << c.guests << "\n";
    }
    return 0;
}
