#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> rides = {{"P-17", 3}};
    auto it = rides.begin();
    it->first = "P-18";
    std::cout << it->second << "\n";
    return 0;
}
