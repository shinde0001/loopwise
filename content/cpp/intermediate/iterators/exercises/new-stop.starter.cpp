#include <iostream>
#include <list>
#include <string>

int main() {
    std::list<std::string> stops = {"Valley", "Lake", "Summit"};
    std::string fresh;
    std::string before;
    while (std::cin >> fresh >> before) {
        stops.push_back(fresh);
    }
    for (auto it = stops.begin(); it != stops.end(); ++it) {
        std::cout << *it << "\n";
    }
    return 0;
}
