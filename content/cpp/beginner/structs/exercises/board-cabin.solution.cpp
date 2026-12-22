#include <iostream>

struct Cabin {
    int limit = 0;
    int load = 0;
    int guests = 0;
};

// Returns true if the guest is now in the cabin.
bool board(Cabin& c, int weight) {
    if (c.load + weight > c.limit) {
        return false;
    }
    c.load += weight;
    c.guests++;
    return true;
}

int main() {
    Cabin c;
    int n = 0;
    std::cin >> c.limit >> n;
    int waiting = 0;
    for (int i = 0; i < n; i++) {
        int weight = 0;
        std::cin >> weight;
        if (!board(c, weight)) {
            waiting++;
        }
    }
    std::cout << "Guests: " << c.guests << "\n";
    std::cout << "Load: " << c.load << " kg\n";
    std::cout << "Waiting: " << waiting << "\n";
    return 0;
}
