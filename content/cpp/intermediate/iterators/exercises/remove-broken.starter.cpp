#include <iostream>
#include <vector>

int main() {
    std::vector<int> tickets;
    int t = 0;
    while (std::cin >> t) {
        tickets.push_back(t);
    }
    int removed = 0;
    // Remove every ticket that is 0 or below, with an iterator.
    for (int x : tickets) {
        std::cout << x << "\n";
    }
    std::cout << "removed: " << removed << "\n";
    return 0;
}
