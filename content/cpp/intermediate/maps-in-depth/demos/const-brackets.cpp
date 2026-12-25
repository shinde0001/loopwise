#include <iostream>
#include <map>
#include <string>

int rides_of(const std::map<std::string, int>& rides, const std::string& code) {
    return rides[code];
}

int main() {
    std::map<std::string, int> rides = {{"P-17", 3}};
    std::cout << rides_of(rides, "P-17") << "\n";
    return 0;
}
