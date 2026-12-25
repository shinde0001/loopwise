#include <iostream>
#include <map>
#include <string>

bool has_ridden(std::map<std::string, int>& rides, const std::string& code) {
    return rides[code] > 0;
}

int main() {
    std::map<std::string, int> rides = {{"P-17", 3}, {"P-02", 1}, {"P-40", 2}};
    std::cout << "Passes: " << rides.size() << "\n";
    for (std::string code : {"P-17", "P-55", "P-90"}) {
        std::cout << code << ": " << (has_ridden(rides, code) ? "yes" : "no") << "\n";
    }
    std::cout << "Passes: " << rides.size() << "\n";
    return 0;
}
