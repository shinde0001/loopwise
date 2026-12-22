#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads;
    int n = 0;
    while (std::cin >> n) {
        loads.push_back(n);
    }

    for (int& load : loads) {
        load -= 10;
    }

    for (int load : loads) {
        std::cout << load << "\n";
    }
    return 0;
}
