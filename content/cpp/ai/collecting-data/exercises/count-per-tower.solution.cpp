#include <iostream>
#include <string>

// The user types the number of rides n, and then the tower of each ride:
// valley, middle or summit. Print how many rides came from each tower.
int main() {
    int n = 0;
    std::cin >> n;
    int valley = 0;
    int middle = 0;
    int summit = 0;
    for (int i = 0; i < n; ++i) {
        std::string tower;
        std::cin >> tower;
        if (tower == "valley") {
            ++valley;
        } else if (tower == "middle") {
            ++middle;
        } else if (tower == "summit") {
            ++summit;
        }
    }
    std::cout << "valley: " << valley << "\n";
    std::cout << "middle: " << middle << "\n";
    std::cout << "summit: " << summit << "\n";
    return 0;
}
