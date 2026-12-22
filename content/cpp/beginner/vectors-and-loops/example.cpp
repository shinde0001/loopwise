#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610, 480};
    int total = 0;
    int heaviest = loads.front();

    for (int load : loads) {
        total += load;
        if (load > heaviest) { heaviest = load; }
    }
    std::cout << "Total: " << total << ", heaviest: " << heaviest << "\n";

    for (std::size_t i = 0; i < loads.size(); i++) {
        std::cout << "Ride " << i + 1 << ": " << loads[i] << "\n";
    }
    return 0;
}
