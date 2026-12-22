#include <iostream>
#include <vector>

struct Cabin {
    int number = 0;
    int guests = 0;
};

// Returns the address of the cabin with the fewest guests,
// or nullptr if there is no cabin.
Cabin* emptiest(std::vector<Cabin>& cabins) {
    if (cabins.empty()) {
        return nullptr;
    }
    return &cabins[0];
}

int main() {
    int n = 0;
    int groups = 0;
    std::cin >> n >> groups;
    std::vector<Cabin> cabins;
    for (int i = 1; i <= n; i++) {
        cabins.push_back({i, 0});
    }

    for (int i = 0; i < groups; i++) {
        int size = 0;
        std::cin >> size;
        // Put this group into the emptiest cabin.
    }

    if (emptiest(cabins) == nullptr) {
        std::cout << "No cabins\n";
    }
    for (const Cabin& c : cabins) {
        std::cout << "Cabin " << c.number << ": " << c.guests << "\n";
    }
    return 0;
}
