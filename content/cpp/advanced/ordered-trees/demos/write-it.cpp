#include <iostream>
#include <iterator>
#include <set>

int main() {
    std::set<int> readings = {12, 35, 18, 50, 27};
    int wanted = 30;
    auto above = readings.lower_bound(wanted);
    std::cout << "First at or above " << wanted << ": " << *above << "\n";
    if (above != readings.begin()) {
        std::cout << "Last below " << wanted << ": " << *std::prev(above) << "\n";
    }
    std::cout << "Smallest: " << *readings.begin() << ", largest: " << *readings.rbegin() << "\n";
    return 0;
}
