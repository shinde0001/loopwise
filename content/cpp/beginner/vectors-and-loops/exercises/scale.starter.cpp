#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int n = 0;
    while (std::cin >> n) {
        loads.push_back(n);
    }

    // Correct every load in the vector here.

    for (int load : loads) {
        std::cout << load << "\n";
    }
    return 0;
}
