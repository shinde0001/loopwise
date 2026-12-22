#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> total;
    std::string gate;
    int guests = 0;
    while (std::cin >> gate >> guests) {
        total[gate] = guests;
    }

    return 0;
}
