#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    int strong = 0;
    for (int x : winds) {
        if (x > 40) {
            ++strong;
        }
    }
    std::cout << "strong: " << strong << "\n";
    return 0;
}
