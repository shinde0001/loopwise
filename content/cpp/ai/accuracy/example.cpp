#include <iostream>
#include <iomanip>
#include <vector>

float accuracy(const std::vector<int>& y, const std::vector<int>& p) {
    int right = 0;
    for (std::size_t i = 0; i < y.size(); ++i) {
        if (p[i] == y[i]) {
            ++right;
        }
    }
    return static_cast<float>(right) / y.size();
}

int faults_found(const std::vector<int>& y, const std::vector<int>& p) {
    int found = 0;
    for (std::size_t i = 0; i < y.size(); ++i) {
        found += y[i] == 1 && p[i] == 1;
    }
    return found;
}

int main() {
    const int minutes = 100;
    std::vector<float> x(minutes, 0.0f);
    std::vector<int> y(minutes, 0);
    std::vector<int> lazy(minutes, 0);
    std::vector<int> rule(minutes, 0);
    for (int i = 0; i < minutes; ++i) {
        x[i] = 29.0f + i % 3;
    }
    x[40] = 47.0f;
    x[41] = 52.0f;
    y[40] = 1;
    y[41] = 1;
    x[70] = 39.0f;
    x[71] = 41.0f;
    x[72] = 40.0f;
    for (int i = 0; i < minutes; ++i) {
        rule[i] = x[i] > 38.0f;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "lazy: accuracy " << accuracy(y, lazy) << ", faults found " << faults_found(y, lazy) << " of 2\n";
    std::cout << "rule: accuracy " << accuracy(y, rule) << ", faults found " << faults_found(y, rule) << " of 2\n";
    return 0;
}
