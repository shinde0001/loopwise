#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<std::vector<float>> lists(n, std::vector<float>(2));
    for (auto& list : lists) {
        std::cin >> list[0] >> list[1];
    }

    std::cout << std::fixed << std::setprecision(2);
    for (int t = 0; t < n; t++) {
        float mix[2] = {0.0f, 0.0f};
        float total = 1.0f;
        // Go through the tokens from 0 to t. Add e to the score, and the weighted lists.
        std::cout << mix[0] / total << " " << mix[1] / total << "\n";
    }
    return 0;
}
