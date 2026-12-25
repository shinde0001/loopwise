#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> guests = {{"valley", 120}, {"summit", 80}, {"midway", 15}};
    for (auto it = guests.begin(); it != guests.end(); ++it) {
        std::cout << it->first << ": " << it->second << "\n";
    }
    return 0;
}
