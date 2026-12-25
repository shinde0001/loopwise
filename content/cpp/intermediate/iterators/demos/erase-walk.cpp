#include <iostream>
#include <vector>

int main() {
    std::vector<int> tickets = {101, 0, 102, 0, 0, 103};
    auto it = tickets.begin();
    while (it != tickets.end()) {
        if (*it == 0) {
            it = tickets.erase(it);
        } else {
            ++it;
        }
    }
    for (int t : tickets) {
        std::cout << t << "\n";
    }
    return 0;
}
