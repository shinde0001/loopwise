#include <algorithm>
#include <iostream>
#include <list>
#include <string>

int main() {
    std::list<std::string> stops = {"Valley", "Lake", "Summit"};
    std::string fresh;
    std::string before;
    while (std::cin >> fresh >> before) {
        auto place = std::find(stops.begin(), stops.end(), before);
        stops.insert(place, fresh);
    }
    for (auto it = stops.begin(); it != stops.end(); ++it) {
        std::cout << *it << "\n";
    }
    return 0;
}
