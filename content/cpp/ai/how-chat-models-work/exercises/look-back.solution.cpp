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
        float total = 0.0f;
        for (int i = 0; i <= t; i++) {
            float weight = std::exp(lists[t][0] * lists[i][0] + lists[t][1] * lists[i][1]);
            total += weight;
            mix[0] += weight * lists[i][0];
            mix[1] += weight * lists[i][1];
        }
        std::cout << mix[0] / total << " " << mix[1] / total << "\n";
    }
    return 0;
}
