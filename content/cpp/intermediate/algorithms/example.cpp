#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> guests = {12, 0, 25, 30, 8};
    auto empty = [](int g) { return g == 0; };
    bool any_empty = std::any_of(guests.begin(), guests.end(), empty);
    std::cout << "Any empty: " << (any_empty ? "yes" : "no") << "\n";
    std::cout << "Total: " << std::accumulate(guests.begin(), guests.end(), 0) << "\n";
    auto fullest = std::max_element(guests.begin(), guests.end());
    std::cout << "Fullest: " << *fullest << " in cabin " << fullest - guests.begin() + 1 << "\n";
    std::erase_if(guests, empty);
    std::cout << "Cabins in use: " << guests.size() << "\n";
    return 0;
}
