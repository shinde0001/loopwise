#include <algorithm>
#include <iostream>
#include <list>
#include <string>

int main() {
    std::list<std::string> stops = {"Valley", "Summit"};
    auto place = std::find(stops.begin(), stops.end(), "Summit");
    if (place != stops.end()) {
        stops.insert(place, "Midway");
    }
    for (auto it = stops.begin(); it != stops.end(); ++it) {
        std::cout << *it << "\n";
    }
    auto last = stops.end();
    --last;
    std::cout << "Last: " << *last << "\n";
    return 0;
}
