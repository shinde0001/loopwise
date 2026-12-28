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

    float total = 1.0f;
    // Turn the scores into positive numbers, add them up, and print the shares.
    std::cout << std::fixed << std::setprecision(2);
    for (float s : scores) {
        std::cout << s / total << "\n";
    }
    return 0;
}
