#include <iostream>
#include <iterator>
#include <set>

int main() {
    int wanted = 0;
    std::cin >> wanted;
    std::set<int> readings;
    int r = 0;
    while (std::cin >> r) {
        readings.insert(r);
    }
    std::cout << "no readings\n";
    return 0;
}
