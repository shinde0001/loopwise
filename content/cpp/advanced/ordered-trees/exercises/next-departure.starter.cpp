#include <iostream>
#include <set>

int main() {
    int now = 0;
    std::cin >> now;
    std::set<int> departures;
    int t = 0;
    while (std::cin >> t) {
        departures.insert(t);
    }
    std::cout << "no more today\n";
    return 0;
}
