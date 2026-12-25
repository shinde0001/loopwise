#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<int, std::string> departures = {{600, "cabin 1"}, {615, "cabin 2"}, {630, "cabin 3"}, {650, "cabin 1"}, {710, "cabin 2"}};
    int now = 640;
    auto next = departures.lower_bound(now);
    if (next != departures.end()) {
        std::cout << "Next after " << now << ": " << next->first << " (" << next->second << ")\n";
    }
    auto from = departures.lower_bound(610);
    auto to = departures.upper_bound(650);
    int between = 0;
    for (auto it = from; it != to; ++it) {
        ++between;
    }
    std::cout << "From 610 to 650: " << between << " departures\n";
    std::cout << "First: " << departures.begin()->first << ", last: " << departures.rbegin()->first << "\n";
    return 0;
}
