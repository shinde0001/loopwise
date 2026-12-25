#include <iostream>
#include <set>

int main() {
    std::set<int> times = {600, 650, 710};
    auto next = times.lower_bound(800);
    if (next == times.end()) {
        std::cout << "No more departures today\n";
    } else {
        std::cout << "Next: " << *next << "\n";
    }
    return 0;
}
