#include <algorithm>
#include <iostream>
#include <vector>

struct Cabin {
    int number = 0;
    int guests = 0;
};

int main() {
    std::vector<Cabin> cabins;
    Cabin c;
    while (std::cin >> c.number >> c.guests) {
        cabins.push_back(c);
    }
    std::cout << "no cabins\n";
    return 0;
}
