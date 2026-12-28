#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<float> scores(n);
    for (float& s : scores) {
        std::cin >> s;
    }

    float biggest = *std::max_element(scores.begin(), scores.end());
    float total = 0.0f;
    for (float& s : scores) {
        s = std::exp(s - biggest);
        total += s;
    }
    std::cout << std::fixed << std::setprecision(2);
    for (float s : scores) {
        std::cout << s / total << "\n";
    }
    return 0;
}
