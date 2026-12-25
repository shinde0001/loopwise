#include <iostream>
#include <set>

int main() {
    int now = 0;
    std::cin >> now;
    std::set<int> departures;
    int t = 0;
    while (std::cin >> t) {
        departures.insert(t);
    }
    auto next = departures.lower_bound(now);
    if (next == departures.end()) {
        std::cout << "no more today\n";
    } else {
        std::cout << "next: " << *next << "\n";
    }
    return 0;
}
