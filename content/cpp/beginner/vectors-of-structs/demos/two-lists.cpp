#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> cabins = {3, 1, 5};
    std::vector<int> guests = {12, 28, 7};
    std::sort(guests.begin(), guests.end(), std::greater<int>());
    for (std::size_t i = 0; i < cabins.size(); i++) {
        std::cout << "Cabin " << cabins[i] << ": " << guests[i] << "\n";
    }
    return 0;
}
