#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> stations = {"Valley", "Forest", "Summit"};
    for (const auto& station : stations) {
        std::cout << station << " has " << station.size() << " letters\n";
    }
    return 0;
}
