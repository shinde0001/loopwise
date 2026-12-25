#include <iostream>
#include <set>

int main() {
    std::set<int> times = {600, 650, 710};
    std::cout << "lower_bound(650): " << *times.lower_bound(650) << "\n";
    std::cout << "upper_bound(650): " << *times.upper_bound(650) << "\n";
    std::cout << "lower_bound(640): " << *times.lower_bound(640) << "\n";
    return 0;
}
