#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> rides = {{"P-17", 3}, {"P-55", 0}, {"P-40", 2}, {"P-90", 0}};
    std::erase_if(rides, [](const std::pair<const std::string, int>& entry) {
        return entry.second == 0;
    });
    for (const auto& [pass, n] : rides) {
        std::cout << pass << " " << n << "\n";
    }
    return 0;
}
