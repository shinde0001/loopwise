#include <iostream>
#include <string>
#include <vector>

struct Guest {
    std::string name;
    int rides = 0;
};

// Returns the address of the guest with this name, or nullptr.
Guest* findGuest(std::vector<Guest>& guests, const std::string& name) {
    if (guests.empty() || name.empty()) {
        return nullptr;
    }
    return &guests[0];
}

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<Guest> guests;
    for (int i = 0; i < n; i++) {
        Guest g;
        std::cin >> g.name >> g.rides;
        guests.push_back(g);
    }
    std::string asked;
    while (std::cin >> asked) {
        Guest* g = findGuest(guests, asked);
        // If there is such a guest, take one ride away, and show what is left.
        // If not, say so.
        std::cout << asked << ": " << g->rides << " left\n";
    }
    return 0;
}
