#include <iostream>
#include <vector>

int main() {
    std::vector<int> tickets;
    int t = 0;
    while (std::cin >> t) {
        tickets.push_back(t);
    }
    int removed = 0;
    auto it = tickets.begin();
    while (it != tickets.end()) {
        if (*it <= 0) {
            it = tickets.erase(it);
            removed++;
        } else {
            ++it;
        }
    }
    for (int x : tickets) {
        std::cout << x << "\n";
    }
    std::cout << "removed: " << removed << "\n";
    return 0;
}
