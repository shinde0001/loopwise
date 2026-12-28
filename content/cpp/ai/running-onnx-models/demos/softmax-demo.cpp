#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>

std::vector<float> naive(std::vector<float> scores) {
    float total = 0;
    for (float& s : scores) {
        s = std::exp(s);
        total += s;
    }
    for (float& s : scores) {
        s /= total;
    }
    return scores;
}

std::vector<float> steady(std::vector<float> scores) {
    float biggest = *std::max_element(scores.begin(), scores.end());
    float total = 0;
    for (float& s : scores) {
        s = std::exp(s - biggest);
        total += s;
    }
    for (float& s : scores) {
        s /= total;
    }
    return scores;
}

int main() {
    std::vector<float> small{2.0f, 0.0f};
    std::vector<float> huge{1000.0f, 999.0f};
    std::cout << "small, naive:  " << naive(small)[0] << " " << naive(small)[1] << "\n";
    std::cout << "small, steady: " << steady(small)[0] << " " << steady(small)[1] << "\n";
    std::cout << "huge, naive is a number: " << !std::isnan(naive(huge)[0]) << "\n";
    std::cout << "huge, steady:  " << steady(huge)[0] << " " << steady(huge)[1] << "\n";
    return 0;
}
