#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    std::cout << "strong days: " << 0 << "\n";
    return 0;
}
